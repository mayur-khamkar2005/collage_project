import { Star } from 'lucide-react';

const RatingStars = ({ rating = 0, size = 16 }) => {
  const filledStars = Math.round(rating);

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={size}
          className={index < filledStars ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
        />
      ))}
    </div>
  );
};

export default RatingStars;
