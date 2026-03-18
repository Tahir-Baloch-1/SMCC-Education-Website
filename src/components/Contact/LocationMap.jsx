import React from 'react';

const LocationMap = () => {
  return (
    <section className="location-map">
      <div className="container">
        <div className="map-container">
          <div className="map-placeholder">
            <div className="map-marker">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <p>Interactive Map Loading...</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;