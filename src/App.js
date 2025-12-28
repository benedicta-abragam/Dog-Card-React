import React from "react";
import dog1 from "./assets/images/dog-1.jpg"
import dog2 from "./assets/images/dog-2.jpg"
import dog3 from "./assets/images/dog-3.jpg"
import dog4 from "./assets/images/dog-4.jpg"

import Dogcard from "./components/dogcards"

function App(){
const dogs =[
    {
        image: dog1,
        name: "Julie Rabbit Ears"
    },
     {
        image: dog2,
        name: "The Innocent Look"
    },
     {
        image: dog3,
        name: "Julie Rabbit Ears"
    },
     {
        image: dog4,
        name: "The Innocent Look"
    },
     {
        image: dog1,
        name: "Big Eyed Buggy"
    },
     {
        image: dog4,
        name: "The Saint Doggo"
    },
     {
        image: dog2,
        name: "Big Eyed Buggy"
    },
     {
        image: dog3,
        name: "The Saint Doggo"
    }
]
return(
   <div className="container">
      {dogs.map((dog, index) => (
        <Dogcard key={index} title={dog.name} image={dog.image} />
      ))}
    </div>
)
}

export default App