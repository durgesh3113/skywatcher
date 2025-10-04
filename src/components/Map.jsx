import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const Map = ({ onLocationSelect, initialPosition }) => {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const searchBoxRef = useRef(null);

  useEffect(() => {
    const loadGoogleMaps = () => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.onload = initializeMap;
      document.head.appendChild(script);
    };

    const initializeMap = () => {
      const map = new window.google.maps.Map(mapRef.current, {
        center: initialPosition,
        zoom: 10,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      markerRef.current = new window.google.maps.Marker({
        position: initialPosition,
        map: map,
        draggable: true,
      });

      // Add click event to map
      map.addListener('click', (e) => {
        const position = e.latLng;
        markerRef.current.setPosition(position);
        onLocationSelect(position.lat(), position.lng());
      });

      // Add drag event to marker
      markerRef.current.addListener('dragend', (e) => {
        const position = e.latLng;
        onLocationSelect(position.lat(), position.lng());
      });

      // Create search box
      const input = document.createElement('input');
      input.type = 'text';
      input.placeholder = 'Search for a place';
      input.style.width = '300px';
      input.style.height = '30px';
      input.style.marginTop = '10px';
      input.style.marginLeft = '10px';
      input.style.padding = '5px';
      input.style.boxSizing = 'border-box';
      input.style.border = '1px solid #ccc';
      input.style.borderRadius = '3px';

      map.controls[window.google.maps.ControlPosition.TOP_LEFT].push(input);

      searchBoxRef.current = new window.google.maps.places.SearchBox(input);

      searchBoxRef.current.addListener('places_changed', () => {
        const places = searchBoxRef.current.getPlaces();
        if (places.length === 0) return;

        const place = places[0];
        if (!place.geometry) return;

        const position = place.geometry.location;
        map.setCenter(position);
        markerRef.current.setPosition(position);
        onLocationSelect(position.lat(), position.lng());
      });
    };

    if (!window.google) {
      loadGoogleMaps();
    } else {
      initializeMap();
    }
  }, [initialPosition, onLocationSelect]);

  return (
    <Box
      ref={mapRef}
      sx={{ width: '100%', height: '100%' }}
    />
  );
};

export default Map;