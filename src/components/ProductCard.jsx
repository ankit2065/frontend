
function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-52 w-full bg-gray-100 object-cover"
      />

      <div className="p-4">

        <span className="text-xs font-medium capitalize text-blue-600">
          {product.category}
        </span>

        <h3 className="mt-2 truncate text-lg font-semibold text-gray-800">
          {product.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">

          <strong className="text-lg font-bold text-blue-600">
            ${product.price}
          </strong>

          <span className="text-sm text-gray-600">
            ⭐ {product.rating}
          </span>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;
