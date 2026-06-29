$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut("C:\Users\Rues0\Desktop\镭元素.lnk")
$Shortcut.TargetPath = "C:\Users\Rues0\Desktop\图片类型记录\start.bat"
$Shortcut.WorkingDirectory = "C:\Users\Rues0\Desktop\图片类型记录"
$Shortcut.WindowStyle = 7
$Shortcut.Description = "镭元素 - 图片参考工具"
$Shortcut.Save()
