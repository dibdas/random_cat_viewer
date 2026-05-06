import { useEffect, useState } from 'react'
import type {CatBreed, CatApiResponse} from "../types/cat"

import renderStat from "../helper/render";

function CatViewer() {
  const[cat,setCat] = useState<CatBreed|null>(null)
  const[loading,setLoading] = useState<boolean>(false)
    useEffect(()=>{
    fetchCat()
  },[])
  async function fetchCat(){
    setLoading(true)
    try{
    const res = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random');
    const data:CatApiResponse = await res.json()
    if(data.success){
      setCat(data.data)
    }
  }
  catch (error) {
      console.error("Failed to fetch cat:", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(()=>{
    fetchCat()
  },[])
  console.log(cat);
 

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Top: Image and Header */}
        <div className="md:flex">
          <div className="md:w-1/2 h-80 relative">
            {loading ? (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
            ) : (
              <img src={cat?.image} alt={cat?.name} className="w-full h-full object-cover" />
            )}
          </div>
          
          <div className="md:w-1/2 p-6 flex flex-col justify-center">
            <h1 className="text-3xl font-black text-gray-800">{cat?.name}</h1>
            <p className="text-orange-500 font-medium mb-2">{cat?.origin}</p>
            <p className="text-gray-400 text-xs italic mb-4">AKA: {cat?.alt_names || "N/A"}</p>
            
            <div className="flex flex-wrap gap-2">
              {cat?.temperament.split(',').map((t, i) => (
                <span key={i} className="bg-orange-50 text-orange-600 text-[10px] px-2 py-1 rounded-md uppercase tracking-wider font-bold">
                  {t.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: Details and Stats */}
        <div className="p-8 border-t border-gray-100">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Left Col: Bio */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-gray-800 uppercase mb-2">About the breed</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{cat?.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-gray-50 p-3 rounded-xl text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Life Span</p>
                  <p className="text-sm font-bold text-gray-700">{cat?.life_span} yrs</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl text-center">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Weight (Metric)</p>
                  <p className="text-sm font-bold text-gray-700">{cat?.weight.metric} kg</p>
                </div>
              </div>
            </div>

            {/* Right Col: Numeric Stats */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-800 uppercase mb-3">Personality Traits</h3>
              {renderStat("affection", cat?.affection_level)}
              {renderStat("energy", cat?.energy_level)}
              {renderStat("intelligence", cat?.intelligence)}
              {renderStat("child_friendly", cat?.child_friendly)}
              {renderStat("dog_friendly", cat?.dog_friendly)}
              {renderStat("social_needs", cat?.social_needs)}
              {renderStat("grooming", cat?.grooming)}
              {renderStat("vocalisation", cat?.vocalisation)}
            </div>

          </div>

          <button 
            onClick={fetchCat}
            disabled={loading}
            className="mt-8 w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-2xl transition-all shadow-xl active:scale-95"
          >
            {loading ? "Searching..." : "Fetch Another Random Cat"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default CatViewer