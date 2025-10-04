// import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import PlantsCard from '../Component/PlantsCard';


const Home = () => {
    // const [Plants, setPlants] = useState([])
    // useEffect(() => {
    //     fetch('https://openapi.programming-hero.com/api/plants')
    //     .then(res=>res.json())
    //    .then(data => setPlants(data.plants))

        
    // }, [])
    
    const { plants } = useLoaderData();
  
    
    
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 max-w-[1440px] mx-auto'>
            
           
            {/* <p>Plants Card</p> */}
            {
                plants.map(plant => (
                    <PlantsCard
                        key={plant.id}
                        plant={plant}   
                    
                    
                    
                    ></PlantsCard>
                ))
            }
                
           
          
            
        </div>
    );
};

export default Home;