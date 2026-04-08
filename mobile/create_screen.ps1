param (
    [Parameter(Mandatory=$true)]
    [string]$ScreenName
)

$ScreenNameLower = $ScreenName.ToLower()
# Convert to PascalCase for Class name
$ClassName = (Get-Culture).TextInfo.ToTitleCase($ScreenNameLower).Replace("_", "")

$BaseDir = "lib/screens/$ScreenNameLower"

# Create directories
New-Item -ItemType Directory -Force -Path "$BaseDir/widgets"
New-Item -ItemType Directory -Force -Path "$BaseDir/utils"

# Create the page file
$PageFile = "$BaseDir/${ScreenNameLower}_page.dart"
$Content = @"
import 'package:flutter/material.dart';
import 'package:fitlife/core/colors/main.dart';

class ${ClassName}Page extends StatefulWidget {
  const ${ClassName}Page({super.key});

  @override
  State<${ClassName}Page> createState() => _${ClassName}PageState();
}

class _${ClassName}PageState extends State<${ClassName}Page> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('${ClassName}'),
        backgroundColor: Colors.transparent,
        elevation: 0,
        foregroundColor: AppColors.textPrimary,
      ),
      body: const Center(
        child: Text('${ClassName} Page'),
      ),
    );
  }
}
"@

$Content | Out-File -FilePath $PageFile -Encoding utf8

Write-Host "✅ Screen '$ScreenNameLower' created successfully at $BaseDir" -ForegroundColor Green
Write-Host "   - $BaseDir/widgets/"
Write-Host "   - $BaseDir/utils/"
Write-Host "   - $BaseDir/${ScreenNameLower}_page.dart"
