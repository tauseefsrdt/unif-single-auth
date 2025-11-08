// import { Empty } from "antd";
// import React, { FC } from "react";
// import { CheckCircleFilled } from "@ant-design/icons";

// export interface Product {
//   id: number;
//   image?: string;
//   title?: string;
//   description?: string;
//   appUrl?: string;
// }

// interface ProductsProps {
//   products: Product[];

//   // ✅ Controlled Form props
//   value?: number[];               // selected appIds
//   onChange?: (value: number[]) => void;
//   isClickable?: boolean;
// }

// const borderColors: Record<string, string> = {
//   HRMS: "border-green-500",
//   CRM: "border-blue-500",
//   Alumni: "border-yellow-500",
//   "My Guruji": "border-blue-500",
//   DMS: "border-teal-500",
//   Placement: "border-green-500",
//   "Travel Desk": "border-yellow-500",
//   "Campus Management": "border-blue-500",
//   "Facility Management": "border-red-500",
// };

// const Products: FC<ProductsProps> = ({
//   products,
//   value = [],
//   onChange,
//   isClickable = false, // default → selection mode
// }) => {
//   if (!products || products.length === 0) {
//     return (
//       <div className="card">
//         <Empty />
//       </div>
//     );
//   }

//   const toggleSelect = (id: number) => {
//     if (!onChange) return;

//     const updated = value.includes(id)
//       ? value.filter(x => x !== id)
//       : [...value, id];

//     onChange(updated);
//   };

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//       {products.map((product) => {
//         const isSelected = value.includes(product.id);

//         return (
//           <div
//             key={product.id}
//             onClick={() => toggleSelect(product.id)}
//             className={`relative flex items-start gap-4 p-4 bg-white rounded-xl shadow hover:shadow-lg transition 
//               border-2 cursor-pointer
//               ${isSelected
//                 ? "border-blue-500 bg-blue-50"
//                 : borderColors[product.title || ""] || "border-gray-300"
//               }
//             `}
//           >
//             {/* ✅ Checkmark */}
//             {isSelected && (
//               <CheckCircleFilled className="absolute top-2 right-2 text-blue-500 text-lg" />
//             )}

//             {/* ✅ Icon */}
//             <div className="w-14 h-14 flex-shrink-0">
//               <img
//                 src={product.image}
//                 className="w-full h-full object-contain"
//               />
//             </div>

//             {/* ✅ Content */}
//             <div className="flex flex-col">
//               <h2 className="text-lg font-semibold text-gray-900">
//                 {product.title}
//               </h2>
//               <p className="text-sm text-gray-600 mt-1">
//                 {product.description}
//               </p>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default Products;


import { Empty } from "antd";
import React, { FC } from "react";
import { CheckCircleFilled } from "@ant-design/icons";

export interface Product {
  id: number;
  image?: string;
  title?: string;
  description?: string;
  appUrl?: string;
}

interface ProductsProps {
  products: Product[];

  // Optional controlled props (for module selection)
  value?: number[];
  onChange?: (value: number[]) => void;

  // ✅ When true → clicking opens appUrl instead of toggling
  isClickable?: boolean;
}

const borderColors: Record<string, string> = {
  HRMS: "border-green-500",
  CRM: "border-blue-500",
  Alumni: "border-yellow-500",
  "My Guruji": "border-blue-500",
  DMS: "border-teal-500",
  Placement: "border-green-500",
  "Travel Desk": "border-yellow-500",
  "Campus Management": "border-blue-500",
  "Facility Management": "border-red-500",
};

const Products: FC<ProductsProps> = ({
  products,
  value = [],
  onChange,
  isClickable = false, // default → selection mode
}) => {
  if (!products || products.length === 0) {
    return (
      <div className="card">
        <Empty />
      </div>
    );
  }

  const handleClick = (product: Product) => {
    // Navigate mode (open in same tab)
    if (product.appUrl) {
      let targetUrl = product.appUrl;

      // Ensure URL has http/https
      if (!/^https?:\/\//i.test(targetUrl)) {
        targetUrl = `http://${targetUrl}`;
      }

      //  Open in the same tab
      window.location.href = targetUrl;
      return;
    }

    //  Selection mode
    if (onChange) {
      const updated = value.includes(product.id)
        ? value.filter((x) => x !== product.id)
        : [...value, product.id];

      onChange(updated);
    }
  };


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => {
        const isSelected = value.includes(product.id);

        return (
          <div
            key={product.id}
            onClick={() => handleClick(product)}
            className={`relative flex items-start gap-4 p-4 bg-white rounded-xl shadow hover:shadow-lg transition 
              border-2 cursor-pointer
              ${isSelected
                ? "border-blue-500 bg-blue-50"
                : borderColors[product.title || ""] || "border-gray-300"
              }
            `}
          >
            {/* Selection icon */}
            {isSelected && !isClickable && (
              <CheckCircleFilled className="absolute top-2 right-2 text-blue-500 text-lg" />
            )}

            {/*  Icon */}
            <div className="w-14 h-14 flex-shrink-0">
              <img
                src={product.image}
                className="w-full h-full object-contain"
                alt={product.title}
              />
            </div>

            {/*  Details */}
            <div className="flex flex-col">
              <h2 className="text-lg font-semibold text-gray-900">{product.title}</h2>
              <p className="text-sm text-gray-600 mt-1">{product.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Products;
