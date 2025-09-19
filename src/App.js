import './App.css';
import { useState ,useEffect} from 'react';
import { makeStyles, Select, MenuItem, FormControl } from "@material-ui/core";


var configlist=[]
//creating styles for components
const useStyles = makeStyles({
  form: {
    width: "500%",
  },
  label: {
    width: "300%",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  MenuItems: {
    width: "300%",
    fontSize: "1.5rem",
    overflow: "scroll",
  },
  error: {
    color: "red",
    paddingRight: "1rem",
  },
  upload: {
    color: "blue",
    paddingRight: "1rem",
  },
  select: {
    width:"200px",
    fontSize: "1.5vw",
  },});
  //send a msg through ipc to electron
const { ipcRenderer } = window.require("electron");
function App() {

  //Step 1 usestate for wifilist,setWifilist and config, setConfig
const [wifilist, setWifilist] = useState("");
const [config, setConfig] = useState("");
function Savewifi(){
const wifidata = config;
const pwdata= document.getElementById("pwd").value;

var wifiinput = ipcRenderer.sendSync("setwifi",wifidata,pwdata);
if(wifiinput == " "){
  console.log("error");
}
else{
  var ipaddress = ipcRenderer.sendSync("networktype");
}
}
function DeleteWifi(){
  const wifidata = config.ssid;
  const pwdata= document.getElementById("pwd").value;
  console.log("wifidata",wifidata)
  var forgetpwd= ipcRenderer.sendSync("forgetwifi", wifidata,pwdata);
  
}
function getthewifilist(){
  console.log("getwifi")
  var response1 = ipcRenderer.sendSync("Getthewifi");
  console.log("response in react",response1)
  //setWifilist(response);
  setWifilist(response1);
  
  } 
  useEffect(() => {    // Update the document title using the browser API    
     console.log("12345", wifilist)
      if(wifilist==""){
      configlist=["null"];}
      else{
      configlist = wifilist;}
  },[wifilist]);


    return (
      <div className="App">
        <h1>
        <div class="image">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS77Yd2Y1gOx-_WdoOLFoU8_0wxRA1mp23Kg&usqp=CAU"/></div>WIFI SETTINGS</h1>
        <header className="App-header">
        <button onClick={getthewifilist}>getwifi</button>
        <label for="wifi-list">Choose a wifi</label>
        <FormControl className="wifi.form" required>
        <Select className="wifi.select"
        displayEmpty
        value={config}
        labelId="wifilist-config"
        label="wifilist-Config"
        onChange={(e) => {
        setConfig(e.target.value);
        if (e.target.value === null) setWifilist("");}}
        >
        <MenuItem className={"wifi.menuItem"} value="" disabled>WIFI</MenuItem>
        {configlist.map((data, i) => (
        <MenuItem className={"wifi.menuItem"} value={configlist[i]}
        >{data.ssid}{data.security === '' ? " Opened" :  " Private"}</MenuItem>  
          ))}
        <MenuItem className={"wifi.menuItems"} value={null}>
                  None
                </MenuItem>
        </Select>     
        
        <div class="password">
        <label for="pwdata">  </label>
        <input type="password" id="pwd" name="pwd"></input>
        </div>
        </FormControl>
        </header> 
        <div class="savewifi">
        <button onClick={Savewifi}>save</button>
        </div>
        <button onClick={DeleteWifi}>Forget Connection</button>
              
           
        </div>
        );}
  export default App;
 