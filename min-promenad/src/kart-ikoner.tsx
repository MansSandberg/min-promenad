import '@fortawesome/fontawesome-free/css/all.min.css';
import L from 'leaflet';

const startIcon = L.divIcon({
  html: '<i class="fa-solid fa-play" style="color:green;font-size:24px"></i>',
  className: '',
  iconSize: [24, 24]
});

export const finishIcon = L.divIcon({
  html: '<i class="fa-solid fa-flag-checkered" style="color:black;font-size:24px"></i>',
  className: '',
  iconSize: [24, 24]
});

export const homeIcon = L.divIcon({
  html: '<i class="fa-solid fa-house" style="color:black;font-size:24px"></i>',
  className: '',
  iconSize: [24, 24]
});

export const cameraIcon = L.divIcon({
  html: '<i class="fa-solid fa-camera" style="color:black;font-size:24px"></i>',
  className: '',
  iconSize: [24, 24]
});

export const walkIcon = L.divIcon({
  html: '<i class="fa-solid fa-person-walking" style="color:black;font-size:24px"></i>',
  className: '',
  iconSize: [24, 24]
});

export const walkStopIcon = L.divIcon({
  html: '<i class="fa-solid fa-person-walking" style="color:red;font-size:24px"></i>',
  className: '',
  iconSize: [24, 24]
});