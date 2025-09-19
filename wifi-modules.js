const wifi = require('node-wifi');
var list 
async function wifimodules(){
    console.log("infunction")
// Initialize wifi module
// Absolutely necessary even to set interface to null
await wifi.init({
    iface: null // network interface, choose a random wifi interface if set to null
  });
  // All functions also return promise if there is no callback given
await wifi
.scan()
.then(networks => {
  // networks
  console.log(networks)
   list= networks;
   
})
.catch(error => {
  // error
  console.log(error)
});
console.log("get list", list)
   return list
}
async function setWifiConnection(wifissid,passwd){
  // Connect to a network

  //Check if the param in null or not
  //if not null then send to connect method
  // if null, return false
  // if the connection is success then function return true
  // failed means ,return catch false
  if(wifissid=="" && passwd=="")
  {
  wifissid=["null"]
  passwd=["null"]
  return false;
  }
  else
  {
   await wifi.connect({ ssid: wifissid, password: passwd }, (res) => {
    console.log("in connection",res)
   })
  }
}
async function setDeleteConnection(wifissid){

  console.log("in delete",wifissid)
   await wifi.deleteConnection({ ssid: wifissid }, error => {
    if (error) {
      console.log(error);
    } else {
      console.log('Deleted');
    }
  });
}
   

module.exports={
    wifimodules,setWifiConnection,setDeleteConnection
}