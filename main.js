const path = require('path');

const { app, BrowserWindow } = require('electron');
const isDev = require('electron-is-dev');
const wifihandle = require("./wifi-modules");
const electron = require("electron");
const networkhandle = require("./static-dhcp");



const ipc = electron.ipcMain; 

function createWindow() {
  // Create the browser window.
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
nodeIntegration: true, //review -- study
contextIsolation: false,
enableRemoteModule: true,

    },
  });

  // and load the index.html of the app.
  // win.loadFile("index.html");
  win.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.join(__dirname, '../build/index.html')}`
  );
  // Open the DevTools.
  if (isDev) {
    win.webContents.openDevTools({ mode: 'detach' });
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

var ssid,password;
ipc.on("setwifi", async (event, wifidata, pwdata)=>{
  console.log("wifivalue");

  // step1: check if the wifidata nd pwdata is null or not, if null return false, 
  // step 2 : filter the ssid from wifidata and pass it to func as a params of ssid,pwdata
  // step 4: get the response from function , resp is either true or false, return it
  if(wifidata == "" && pwdata == ""){
    return false;
  }
 
  var ssid = wifidata.ssid;
  console.log("ssid,pw",ssid,pwdata)
  var wifiinput =  await wifihandle.setWifiConnection(ssid,pwdata);

  console.log("getconnection", wifiinput)
  event.returnValue = wifiinput;
})
ipc.on("networktype",async(event)=>{
  var ipaddress=await networkhandle.staticAndDynamic();
  event.returnValue= ipaddress;
})
ipc.on("forgetwifi", async(event, wifidata,pwdata)=>{
  var forgetpwd = await wifihandle.setDeleteConnection(wifidata);
  event.returnValue= forgetpwd;
})
ipc.on("Getthewifi",async (event) => {
    console.log("before call")
    var response = await wifihandle.wifimodules(); 
    var response1 = response.filter((value, index, self) =>
    index === self.findIndex((t) => (
    t.ssid === value.ssid  && t.ssid !== ''
  )))
    console.log("intermediate call", response1)
    event.returnValue =  response1;
    });

