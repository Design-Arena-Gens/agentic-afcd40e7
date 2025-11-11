export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-4">
          {/* Main Banner */}
          <div className="md:col-span-2 bg-gradient-to-r from-primary to-secondary rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-2">Lowest Prices</h2>
            <p className="text-lg mb-4">Best Quality Shopping</p>
            <div className="flex gap-4">
              <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-2xl font-bold">Free Delivery</p>
                <p className="text-sm">on first order</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-2xl font-bold">COD Available</p>
                <p className="text-sm">pay on delivery</p>
              </div>
            </div>
          </div>

          {/* Side Banner */}
          <div className="bg-orange-400 rounded-lg p-6 text-white flex flex-col justify-center">
            <p className="text-sm font-semibold mb-1">SPECIAL OFFER</p>
            <h3 className="text-2xl font-bold mb-2">Up to 70% OFF</h3>
            <p className="text-sm">On Fashion & Lifestyle</p>
            <button className="mt-4 bg-white text-orange-400 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
