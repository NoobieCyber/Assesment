// src/components/ProteinViewer.js
import React, { useEffect, useRef, useState } from 'react';
import { Stage, Shape } from 'ngl'; 

const ProteinViewer = ({ proteinFile, spin, searchBox }) => {
  const viewRef = useRef(null);
  const [stage, setStage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const searchBoxRef = useRef(null);

  // Initialize Stage
  useEffect(() => {
    let newStage;
    if (viewRef.current) {
      setError(null);
      newStage = new Stage(viewRef.current, { backgroundColor: 'white' });
      setStage(newStage);
      const handleResize = () => { if (newStage) newStage.handleResize(); };
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        if (newStage) newStage.dispose(); 
      };
    }
  }, []);

  // Load File
  useEffect(() => {
    if (stage && !proteinFile) {
        stage.removeAllComponents();
        setError(null);
        setLoading(false);
        return;
    }
    
    if (stage && proteinFile) {
      setLoading(true); 
      setError(null);    
      stage.removeAllComponents(); 
      
      const fileExtension = proteinFile.name.split('.').pop();
      if (!fileExtension) {
        setError("Error: Could not determine file type");
        setLoading(false);
        return;
      }

      stage.loadFile(proteinFile, { ext: fileExtension }).then((component) => {
        console.log("NGL: File loaded, adding representations.");
        // This is where Error 1 (reading 'length') is likely happening
        component.addRepresentation('cartoon', { color: 'residueindex' }); 
        component.addRepresentation('ball+stick', { sele: 'hetero and not water' });
        setTimeout(() => component.autoView(100), 10);
        setLoading(false); 
      }).catch(e => {
        // This catch block shows Error 1 in the UI
        console.error("NGL File Load Error:", e);
        setError("Error loading file: " + e.message); 
        setLoading(false);
      });
    }
  }, [proteinFile, stage]);

  // Handle 3D Spin
  useEffect(() => {
    if (stage) stage.setSpin(spin);
  }, [spin, stage]);


  // Draw/update the search box
  useEffect(() => {
    if (stage) {
      if (searchBoxRef.current) {
        stage.removeComponent(searchBoxRef.current);
        searchBoxRef.current = null;
      }

      if (searchBox) {
        try {
          const shape = new Shape("searchBox");
          
          // --- FIX IS HERE ---
          // We explicitly cast all values to Number() to be safe.
          const position = [
            Number(searchBox.center.x), 
            Number(searchBox.center.y), 
            Number(searchBox.center.z)
          ];
          const color = [1, 0, 0.8]; // Pink
          const halfSizeX = Number(searchBox.size.x / 2);
          const halfSizeY = Number(searchBox.size.y / 2);
          const halfSizeZ = Number(searchBox.size.z / 2);
          // --- END FIX ---

          shape.addBox(position, color, halfSizeX, halfSizeY, halfSizeZ);
          
          const shapeComponent = stage.addComponentFromObject(shape);
          
          shapeComponent.addRepresentation("surface", { 
            opacity: 0.3, 
            side: "front",
            color: "#FF0088"
          });

          searchBoxRef.current = shapeComponent;
        } catch (e) {
          // This will catch the 'CreateListFromArrayLike' error
          console.error("NGL searchBox Error:", e);
          setError("Error drawing search box: " + e.message);
        }
      }
    }
  }, [stage, searchBox]);


  // Render the component (No change)
  return (
    <div 
      ref={viewRef} 
      className="w-full h-full absolute rounded-lg"
      style={{ backgroundColor: '#ffffff' }}
    >
      {!proteinFile && !loading && !error && (
        <div className="w-full h-full flex justify-center items-center text-gray-500 text-sm p-4 text-center">
          {searchBox ? "Upload a protein on the 'Protein Preparation' tab" : "Upload a file or enter SMILES on the 'Ligand Preparation' tab"}
        </div>
      )}
      
      {loading && (
        <div className="absolute inset-0 flex justify-center items-center bg-white bg-opacity-75 z-10">
          <span className="text-blue-600 font-semibold">Loading molecule...</span>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex flex-col justify-center items-center bg-red-100 p-4 z-10 text-center">
          <span className="text-red-700 font-bold">Failed to load molecule</span>
          <span className="text-red-600 text-sm mt-2">{error}</span>
        </div>
      )}
    </div>
  );
};

export default ProteinViewer;