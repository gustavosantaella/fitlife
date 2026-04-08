#!/bin/bash

# Check if screen name is provided
if [ -z "$1" ]; then
  echo "Error: Please provide a screen name (e.g., ./create_screen.sh settings)"
  exit 1
fi

SCREEN_NAME=$1
# Convert to underscore case if needed (simple approximation)
SCREEN_NAME_LOWER=$(echo "$SCREEN_NAME" | tr '[:upper:]' '[:lower:]')
# Convert to PascalCase for the Class name
CLASS_NAME=$(echo "$1" | sed -r 's/(^|_)([a-z])/\U\2/g')

# Paths
BASE_DIR="lib/screens/$SCREEN_NAME_LOWER"

# Create directories
mkdir -p "$BASE_DIR/widgets"
mkdir -p "$BASE_DIR/utils"

# Create the page file
PAGE_FILE="$BASE_DIR/${SCREEN_NAME_LOWER}_page.dart"

cat <<EOF > "$PAGE_FILE"
import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';

class ${CLASS_NAME}Page extends StatefulWidget {
  const ${CLASS_NAME}Page({super.key});

  @override
  State<${CLASS_NAME}Page> createState() => _${CLASS_NAME}PageState();
}

class _${CLASS_NAME}PageState extends State<${CLASS_NAME}Page> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('${CLASS_NAME}'),
        backgroundColor: Colors.transparent,
        elevation: 0,
        foregroundColor: AppColors.textPrimary,
      ),
      body: const Center(
        child: Text('${CLASS_NAME} Page'),
      ),
    );
  }
}
EOF

echo "✅ Screen '$SCREEN_NAME_LOWER' created successfully at $BASE_DIR"
echo "   - $BASE_DIR/widgets/"
echo "   - $BASE_DIR/utils/"
echo "   - $BASE_DIR/${SCREEN_NAME_LOWER}_page.dart"
