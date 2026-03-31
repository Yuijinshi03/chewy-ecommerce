// frontend/ecommerce/src/components/common/LoadingSkeleton.jsx

export default function LoadingSkeleton() {
    return (
        // The outer card — same shape/size as a real ProductCard
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">

            {/* IMAGE PLACEHOLDER — same height as product image (h-64) */}
            <div className="h-64 bg-gray-200 animate-pulse" />

            {/* TEXT PLACEHOLDERS — mimic the product name, price, button */}
            <div className="p-4 flex flex-col gap-3">

                {/* Fake product name — wide bar */}
                <div className="h-4 bg-gray-200 rounded-full animate-pulse w-3/4" />

                {/* Fake price — shorter bar */}
                <div className="h-4 bg-gray-200 rounded-full animate-pulse w-1/3" />

                {/* Fake button — full width */}
                <div className="h-10 bg-gray-200 rounded-xl animate-pulse w-full mt-1" />

            </div>
        </div>
    );
}