import Device from "./device";
import { useContext } from "react";
import { devicesContext } from "./DevicesProvider";

export default function SamsungDevices() {
  const { devices,handleBuy } = useContext(devicesContext);

  const samsungDevices = devices.filter(
    item => item.category === "samsung"
  );

  return (
    <div style={{ display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "50"}}>
      {samsungDevices.map(device => (
        <div key={device.id}  style={{marginBottom:"20px"}}>
          <Device
            name={device.name}
            price={device.price}
            image={device.image}
            handleBuy={() => handleBuy(device)} 
          />
        </div>
      ))}
    </div>
  );
}
