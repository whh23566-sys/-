var WshShell = new ActiveXObject("WScript.Shell");
var shortcut = WshShell.CreateShortcut("C:\\Users\\Rues0\\Desktop\\镳元素.lnk");
shortcut.TargetPath = "C:\\Users\\Rues0\\Desktop\\图片类型记录\\start.bat";
shortcut.WorkingDirectory = "C:\\Users\\Rues0\\Desktop\\图片类型记录";
shortcut.WindowStyle = 7;
shortcut.Description = "镳元素";
shortcut.Save();
