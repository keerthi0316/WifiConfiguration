var set_ip_address = require('set-ip-address')

async function staticAndDynamic(){
    var wlp3s0 = {
        interface: 'wlp3s0',
        ip_address: '192.168.16.50',
        prefix: 20,
        gateway: '192.168.16.1',
        nameservers: ['8.8.8.8'], // nameservers can also be a string separated by space/comma, ex: `"1.1.1.1, 8.8.8.8 8.8.4.4"`
        optional: true // (netplan) - dont wait for interfaces to avoid boot delay
      }
      set_ip_address.configure([wlp3s0]).then(() => console.log('done writing config files'))
    }
   module.exports={
    staticAndDynamic
   }