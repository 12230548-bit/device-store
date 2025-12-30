import { createContext, useState } from "react";
import myImage1 from "./myImage1.png";
import iphone11 from "./iphone11.png";
import promax13 from "./promax13.png";
import iphoneX from "./iphoneX.png";
import XSmax from "./XSmax.png.jpg";
import ipadpro11pro from "./ipadpro11pro.png";
import ipad13pro from "./ipad13pro.jpg";
import ipadair6 from "./ipdair6.png";
import ipadmini5 from "./ipadmini5.png";
import ipadmini6 from "./ipadmini6.png";
import samsungS7 from "./samsungS7.png";
import samsungA32 from "./samsungA32.jpg";
import samsungnote20 from "./samsungnote20.png";
import tabS2 from "./tabS2.png";
import tabS10 from "./tabS10.png";
import tabA9 from "./tabA9.jpeg";
import appleTV from "./appleTV.png";
import samsungTV from "./samsungTV.png";
import lifegoodTV from "./LifegoodTV.png.jpg";
import lenovoTV from "./lenovoTV.png";
import sonyTV from "./sonyTV.png";
import axios from "axios";

export const devicesContext = createContext();

const devices = [
  { id:1 , name:"iphone 13",category:"apple",image: myImage1 ,price: "500$" },
  { id:2 , name:"iphone 11",category:"apple",image: iphone11 ,price: "450$" },
  { id:3, name:"iphone 13 pro max",category:"apple",image: promax13,price: "550$" },
  { id:4, name:"iphone X",category:"apple",image: iphoneX,price: "400$" },
  { id:5, name:"iphone XSmax",category:"apple",image: XSmax,price: "450$" },
  { id:6, name:"ipad11pro",category:"apple",image: ipadpro11pro,price: "500$" },
  { id:7, name:"ipad13pro",category:"apple",image: ipad13pro,price: "550$" },
  { id:8, name:"ipadair6",category:"apple",image: ipadair6,price: "500$" },
  { id:9, name:"ipadmini6",category:"apple",image: ipadmini6,price: "300$" },
  { id:10, name:"ipadmini5",category:"apple",image: ipadmini5,price: "250$" },
  { id:11, name:"samsung S7",category:"samsung",image: samsungS7,price: "200$" },
  { id:12, name:"samsung A32",category:"samsung",image: samsungA32,price: "200$" },
  { id:13, name:"samsung note 20",category:"samsung",image: samsungnote20,price: "200$" },
  { id:14, name:"tabS2",category:"samsung",image: tabS2,price: "250$" },
  { id:15, name:"tabS10",category:"samsung",image: tabS10,price: "700$" },
  { id:16, name:"tabA9",category:"samsung",image: tabA9,price: "500$" },
  { id:17, name:"toshiba tv",category:"tv",image: appleTV,price: "400$" },
  { id:18, name:"samsung tv",category:"tv",image: samsungTV,price: "450$" },
  { id:19, name:"LG tv",category:"tv",image: lifegoodTV,price: "350$" },
  { id:20, name:"Lenovo tv",category:"tv",image: lenovoTV,price: "400$" },
  { id:21, name:"sony tv",category:"tv",image: sonyTV,price: "400$" }
];

export default function DevicesProvider({ children }) {
  const [boughtDevices, setBoughtDevices] = useState([]);

  // BUY DEVICE
  async function handleBuy(device) {
    setBoughtDevices(prev => {
      const existing = prev.find(item => item.name === device.name);
      if (existing) {
        return prev.map(item =>
          item.name === device.name
            ? { ...item, count: item.count + 1 }
            : item
        );
      }
      return [...prev, { ...device, id: Date.now(), count: 1 }];
    });

    // Backend call
    try {
      await axios.post("http://localhost:3001/bought-devices", {
        name: device.name,
        category: device.category,
        price: device.price,
        count: 1
      });
    } catch (error) {
      console.error("Error adding device to backend:", error);
    }
  }

  // DELETE DEVICE
  async function DeleteDevice(id) {
    setBoughtDevices(prev => prev.filter(item => item.id !== id));

    try {
      await axios.delete(`http://localhost:3001/bought-devices/${id}`);
    } catch (error) {
      console.error("Error deleting device from backend:", error);
    }
  }

  // UPDATE DEVICE COUNT
  async function UpdateDeviceCount(id, newCount) {
    setBoughtDevices(prev =>
      prev.map(device =>
        device.id === id ? { ...device, count: Number(newCount) } : device
      )
    );

    try {
      await axios.put(`http://localhost:3001/bought-devices/${id}`, {
        count: Number(newCount)
      });
    } catch (error) {
      console.error("Error updating device count in backend:", error);
    }
  }

  return (
    <devicesContext.Provider
      value={{
        devices,
        boughtDevices,
        handleBuy,
        DeleteDevice,
        UpdateDeviceCount
      }}
    >
      {children}
    </devicesContext.Provider>
  );
}
