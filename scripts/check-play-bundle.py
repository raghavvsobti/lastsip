#!/usr/bin/env python3
"""Read-only preflight for a generated Android App Bundle. No upload or signing."""
import argparse
import struct
import subprocess
import xml.etree.ElementTree as ET
import zipfile

ANDROID = "{http://schemas.android.com/apk/res/android}"
EXPECTED_PACKAGE = "app.lastsip.mobile"
FORBIDDEN = {
    "android.permission.REQUEST_INSTALL_PACKAGES", "android.permission.READ_SMS",
    "android.permission.RECEIVE_SMS", "android.permission.SEND_SMS",
    "android.permission.READ_CALL_LOG", "android.permission.WRITE_CALL_LOG",
    "android.permission.BIND_ACCESSIBILITY_SERVICE",
    "com.google.android.gms.permission.AD_ID",
}


def elf_load_alignment(data):
    """Return minimum PT_LOAD alignment, in bytes, for a 64-bit native library."""
    if data[:4] != b"\x7fELF" or data[4] != 2 or data[5] not in (1, 2):
        raise ValueError("Expected 64-bit ELF")
    order = "<" if data[5] == 1 else ">"
    offset = struct.unpack_from(order + "Q", data, 32)[0]
    entry_size, count = struct.unpack_from(order + "HH", data, 54)
    alignments = []
    for index in range(count):
        fields = struct.unpack_from(order + "IIQQQQQQ", data, offset + index * entry_size)
        if fields[0] == 1:  # PT_LOAD
            alignments.append(fields[-1])
    if not alignments:
        raise ValueError("No PT_LOAD segments")
    return min(alignments)


def check_manifest(root):
    if root.attrib.get("package") != EXPECTED_PACKAGE:
        raise ValueError("Unexpected package: " + str(root.attrib.get("package")))
    sdk = root.find("uses-sdk")
    if sdk is None or int(sdk.attrib.get(ANDROID + "targetSdkVersion", "0")) < 36:
        raise ValueError("Target SDK must be at least 36")
    components = root.findall(".//service")
    requested = {node.attrib.get(ANDROID + "name") for node in root if node.tag.startswith("uses-permission")}
    requested.update(node.attrib.get(ANDROID + "permission") for node in components)
    invalid = FORBIDDEN.intersection(requested)
    if invalid:
        raise ValueError("Unexpected restricted permissions: " + ", ".join(sorted(invalid)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle")
    parser.add_argument("--bundletool", required=True, help="Path to official bundletool-all JAR")
    args = parser.parse_args()
    command = ["java", "-jar", args.bundletool]
    subprocess.run(command + ["validate", "--bundle=" + args.bundle], check=True)
    manifest = subprocess.check_output(command + ["dump", "manifest", "--bundle=" + args.bundle, "--module=base"], text=True)
    check_manifest(ET.fromstring(manifest))
    config = subprocess.check_output(command + ["dump", "config", "--bundle=" + args.bundle], text=True)
    if "PAGE_ALIGNMENT_16K" not in config:
        raise ValueError("Bundletool config does not explicitly confirm 16 KB page alignment; investigate")
    with zipfile.ZipFile(args.bundle) as archive:
        libraries = [name for name in archive.namelist() if name.endswith(".so") and any("/lib/" + abi + "/" in name for abi in ("arm64-v8a", "x86_64"))]
        if not any("/lib/arm64-v8a/" in name for name in libraries):
            raise ValueError("Missing arm64-v8a libraries")
        for name in libraries:
            if elf_load_alignment(archive.read(name)) < 16384:
                raise ValueError("Native library not 16 KB ELF-aligned: " + name)
    print("Bundle format, base manifest, target SDK, 16 KB metadata and 64-bit ELF preflight passed.")
    print("Still verify release certificate, generated split APK zip alignment and run on a 16 KB device.")


if __name__ == "__main__":
    main()
