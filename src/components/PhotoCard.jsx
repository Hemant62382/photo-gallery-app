import React from 'react'

const PhotoCard = ({photo, toggleFavourite, isFavourite}) => {
     return (
    <div className="border overflow-hidden flex flex-col justify-between bg-gradient-to-r from-indigo-200 via-pink-300 to-purple-300 
            p-1 rounded-xl shadow-xl">
      <img className='flex-1' src={photo.download_url} alt={photo.author} />
      <div className="p-2  flex justify-between items-center">
        <p className='text-xl text-white/90'>{photo.author}</p>
        <button className='text-l border rounded-full p-1 cursor-pointer' onClick={() => toggleFavourite(photo.id)}>
          {isFavourite ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}

export default PhotoCard
