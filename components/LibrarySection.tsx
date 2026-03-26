import { sampleBooks } from '@/lib/constants';
import React from 'react';
import BookCard from './BookCard';


const LibrarySection = () => {
  return (
        <div className='library-books-grid'>
            {sampleBooks.map((book) => (
                <BookCard 
                    key={book._id}
                    title={book.title}
                    author={book.author}
                    coverURL={book.coverURL}
                    slug={book.slug}
                />
            ))}
        </div>
  )
}

export default LibrarySection;