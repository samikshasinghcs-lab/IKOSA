#!/usr/bin/env python3
"""
IKOSA Platform — Batch 4 Final Release Packager (Complete 20-Segment Architecture)
Creates the final release ZIP: ikosa-platform-batch4-checkpoint.zip
Excludes node_modules, dist, .git, and temporary files.
"""

import os
import zipfile
import shutil
import sys

def make_zip(source_dir, output_zip_path):
    os.makedirs(os.path.dirname(output_zip_path), exist_ok=True)
    
    exclude_dirs = {
        'node_modules',
        'dist',
        '.git',
        '.cache',
        '.turbo',
        '__pycache__'
    }
    exclude_files = {
        '.DS_Store',
        'package-lock.json',
        'ikosa-platform-segment01-checkpoint.zip',
        'ikosa-platform-batch1-checkpoint.zip',
        'ikosa-platform-batch2-checkpoint.zip',
        'ikosa-platform-batch3-checkpoint.zip',
        'ikosa-platform-batch4-checkpoint.zip'
    }

    print(f"Creating archive: {output_zip_path}")
    count = 0
    with zipfile.ZipFile(output_zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(source_dir):
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            for file in files:
                if file in exclude_files or file.endswith('.pyc') or file.endswith('.tmp'):
                    continue
                
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, source_dir)
                
                if os.path.abspath(full_path) == os.path.abspath(output_zip_path):
                    continue
                    
                zf.write(full_path, rel_path)
                count += 1
                
    file_size_mb = os.path.getsize(output_zip_path) / (1024 * 1024)
    print(f"Successfully packaged {count} files into {output_zip_path} ({file_size_mb:.2f} MB)")

if __name__ == '__main__':
    workspace_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    batch4_out = os.path.join(workspace_root, 'public', 'ikosa-platform-batch4-checkpoint.zip')
    make_zip(workspace_root, batch4_out)
    
    # Mirror to previous batch names for backward compatibility
    for alt_name in [
        'ikosa-platform-batch3-checkpoint.zip',
        'ikosa-platform-batch2-checkpoint.zip',
        'ikosa-platform-batch1-checkpoint.zip',
        'ikosa-platform-segment01-checkpoint.zip'
    ]:
        target = os.path.join(workspace_root, 'public', alt_name)
        shutil.copyfile(batch4_out, target)
        print(f"Mirrored release to: {target}")
