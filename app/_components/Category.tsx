"use client"
import Categories from './Categoriess';
import CategoryBar from './CategoryBar'; 

const Category = ({setSelectedCat, selectedCat}: {setSelectedCat: (v: string) => void; selectedCat: string | null}) => {
  return (
  <div className="lg:w-400 overflow-auto border p-4 rounded-2xl mt-10  mx-5">
    <CategoryBar />
    <Categories setSelectedCat={setSelectedCat} selectedCat={selectedCat} />

  </div>
  )
}

export default Category