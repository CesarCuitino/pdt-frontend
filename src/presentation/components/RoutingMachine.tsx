import L from "leaflet";
import { createControlComponent } from "@react-leaflet/core";
import "leaflet-routing-machine";

// Definir la interfaz para las props
interface RoutingMachineProps extends L.ControlOptions {
  waypoints: L.LatLngExpression[];
}

const createRoutingMachineLayer = ({ waypoints }: RoutingMachineProps) => {

  const userWaypoints: L.Routing.Waypoint[] = [];

  const rawUserRouting = window.localStorage.getItem('pdt_user_routing');
  if(rawUserRouting) {
    const parsed = JSON.parse(rawUserRouting) as {latitude: number, longitude: number}[];
    parsed.forEach(wp => userWaypoints.push(L.Routing.waypoint(L.latLng(wp.latitude, wp.longitude))))
    console.log("parsed",parsed)
  }
  
  console.log(rawUserRouting)
  const instance = L.Routing.control({
    waypoints: userWaypoints,
    lineOptions: {
        styles: [{ color: "#6FA1EC", weight: 4 }],
        extendToWaypoints: true,
        missingRouteTolerance: 100
    },
    collapsible: true,
    addWaypoints: true,
    routeWhileDragging: true,
    fitSelectedRoutes: true,
    showAlternatives: true,
    show: false,
    summaryTemplate: "<b>Distancia:</b> {distance} - <b>Tiempo:</b> {time}",
    //distanceTemplate: "<b>{distance}</b>",
    //timeTemplate: "<b>Tiempo2:</b> {time}"
  });

  return instance;
};

const RoutingMachine = createControlComponent(createRoutingMachineLayer);

export default RoutingMachine;
