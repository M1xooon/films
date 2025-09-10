import React from "react";

interface StarRatingProps {
  value: number;           // 0..5 (может быть дробным)
  max?: number;            // по умолчанию 5
  readOnly?: boolean;      // если true — звездочки не кликабельны
  onChange?: (newValue: number) => void; // если нужно интерактивно изменять
}

const StarRating: React.FC<StarRatingProps> = ({
  value,
  max = 5,
  readOnly = true,
  onChange,
}) => {
  const rounded = Math.round(value);

  return (
    <div className="star-rating" role="img" aria-label={`Рейтинг ${value} из ${max}`}>
      {Array.from({ length: max }).map((_, i) => {
        const idx = i + 1;
        const filled = idx <= rounded;
        return (
          <span
            key={idx}
            className={`star ${filled ? "filled" : ""} ${!readOnly && onChange ? "clickable" : ""}`}
            onClick={() => {
              if (!readOnly && onChange) onChange(idx);
            }}
            aria-hidden="true"
          >
            {filled ? "★" : "☆"}
          </span>
        );
      })}
      <span className="rating-value">{value.toFixed(1)}</span>
    </div>
  );
};

export default StarRating;
