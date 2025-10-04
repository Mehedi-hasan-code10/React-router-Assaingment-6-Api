import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const PlantsDetailes = () => {
    const {id} = useParams()  
    console.log(id);

     const [plant,setPlant]=useState({})
    useEffect(() => {
    //     fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    //     .then(res=>res.json())
        //    .then(data => setPlant(data.plants))
        

        axios(`https://openapi.programming-hero.com/api/plant/${id}`)
        // .then(res=>res.json())
       .then(data => setPlant(data.data.plants))

        
    }, [id])
    const {name,image,category,price,description}=plant;


    console.log(plant);


    return (
        <div>
            <div className="card bg-base-100 w-full mx-auto shadow-sm border
           ">
  <figure>
    <img className='w-[330px] h-[250px] object-cover rounded-2xl'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body w-full mx-auto border">
    <h2 className="card-title ">{name}</h2>
    <p>{description}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default PlantsDetailes;