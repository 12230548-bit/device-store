import Device from "./device";
import { useContext } from "react";
import { devicesContext } from "./DevicesProvider";

export default function TvDevices() {
  const { devices,handleBuy } = useContext(devicesContext);

  const onlyTv = devices.filter(
    item => item.category === "tv"
  );

  return (
    <div style={{ display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "50"}}>
      {onlyTv.map(device => (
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
