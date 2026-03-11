import { Package, ShoppingCart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';


interface Supply {
  id: number;
  name: string;
  category: string;
  description: string;
  images: string[];          // changed from single image to array
  price: string;
  basePrice: number;
  unit: string;
}

const supplies: Supply[] = [
  {
    id: 1,
    name: 'Portland Cement',
    category: 'Cement & Concrete',
    description: 'High-quality Portland cement for all construction applications with guaranteed strength.',
    images: [
      'https://media.istockphoto.com/id/804350724/photo/cement-bags-stack-paper-sacks-isolated-on-white-background-3d-illustration.jpg?s=612x612&w=0&k=20&c=aIm_kuOyK_pTENn5oXp03wyfAmRz1ifc21cPm87ll2A=',
      'https://media.istockphoto.com/id/1448349078/photo/cement-bags-o-sacks-isolated-on-white.jpg?s=612x612&w=0&k=20&c=F5_VosP_qf9xYgyVth-Vs3OsSjaL0gZBMae39zZ3Zmg=',
      'https://media.istockphoto.com/id/587810938/photo/cement-bags-paper-sacks-isolated-on-white-background-3d-rendering.jpg?s=612x612&w=0&k=20&c=1Qoeo8k1SjONr8n1J6TitM9idBnLXcZ4ihFTx0vauJI=',
      'https://media.istockphoto.com/id/476199746/photo/cement-bag.jpg?s=612x612&w=0&k=20&c=k19bqUrqhEttj5IG_Dne9RYRkqTY72Ud9o2viZNuG-U=',
      'https://media.istockphoto.com/id/2176290019/photo/bags-of-cement-concrete-on-wooden-pallets-equipment-construction-materials-rendering-of-3d.jpg?s=612x612&w=0&k=20&c=w1EhtqEovaJC2n9sLdjzB64J0xrYpjZmwP-TrrXRrIU=',
    ],
    price: 'From 2 KES/bag',
    basePrice: 2,
    unit: 'bag',
  },
  {
    id: 2,
    name: 'Reinforced Steel Bars',
    category: 'Steel & Metals',
    description: 'Premium grade reinforced steel bars for structural reinforcement and durability.',
    images: [
      'https://media.istockphoto.com/id/821134188/photo/construction-iron.jpg?s=612x612&w=0&k=20&c=ocX4GvLL3o6p2uVwJd51_VSPx_kec6SdNrn8bVf-JL4=',
      'https://media.istockphoto.com/id/178966522/photo/construction-material.jpg?s=612x612&w=0&k=20&c=aKOD0vRf-bDVVktJw7gsHaWYAaPQnWOCKBl93GlOzEw=',
      'https://media.istockphoto.com/id/182715106/photo/steel.jpg?s=612x612&w=0&k=20&c=JuXt9Y9VME5SnIlTol00PBVxYYIZ7YtKhtk-XMPaVW4=',
      'https://media.istockphoto.com/id/1138879153/photo/steel-bar-raw-material-for-construction.jpg?s=612x612&w=0&k=20&c=JfgJhZQXRrq-vmIahbVk7B_wdfdh7IvQG99XgnI_nBw=',
      'https://media.istockphoto.com/id/1740362357/photo/reinforced-steel-bars-and-deformed-steel-bars-along-with-steel-bars-at-the-construction-site.jpg?s=612x612&w=0&k=20&c=VJeQVXg5g9b9kkJGG0SD63TqUZoWdRV6OubNkael6YM=',
    ],
    price: 'From 2 KES/kg',
    basePrice: 2,
    unit: 'kg',
  },
  {
    id: 3,
    name: 'Ready Mix Concrete',
    category: 'Concrete Solutions',
    description: 'Pre-mixed concrete delivered fresh to your site with consistent quality standards.',
    images: [
      'https://media.istockphoto.com/id/1077143288/video/fresh-concrete-being-poured-out-of-the-drum-of-the-concrete-mixer.avif?s=640x640&k=20&c=vohgwM259v069dpd16sPchD2__jfQVsUarfdTO1bz_M=',
      'https://media.istockphoto.com/id/1369269359/video/road-construction-concrete-pouring.avif?s=640x640&k=20&c=AadnT5AvU93eeo0k4Iki-bFLNG4_WZ7q445WlP7KJfU=',
      'https://media.istockphoto.com/id/1154814423/video/workers-pouring-concrete-into-large-steel-molds-on-a-construction-site.avif?s=640x640&k=20&c=AZ8yZnPFfAbFQ1Wzk3yBHpnZaIG1-YOjdtM83bFvdyE=',
      'https://media.istockphoto.com/id/946487866/video/man-working-on-wet-cement.avif?s=640x640&k=20&c=UB_Gk0kNzRXaF9W52BSy4WdWyNwxW9GVG8KDeK3_kag=',
      'https://media.istockphoto.com/id/1077130318/video/concrete-being-poured-out-of-the-concrete-mixer.avif?s=640x640&k=20&c=FUD1zxXvbKFj1jfyziItCyikK1i5iU7N5MjVJc-xF4A=',
    ],
    price: 'From 2 KES/m³',
    basePrice: 2,
    unit: 'm³',
  },
  {
    id: 4,
    name: 'Timber & Plywood',
    category: 'Wood Materials',
    description: 'High-grade timber and plywood for framing, flooring, and interior applications.',
    images: [
      'https://media.istockphoto.com/id/883091686/photo/new-house-construction-framing.jpg?s=612x612&w=0&k=20&c=7ecqtNNEM04fO3cwSZHyZGZN90HRSQ-TXMC1irOlzzw=',
      'https://media.istockphoto.com/id/1197742752/photo/piles-of-wood-planks-in-timber-yard.jpg?s=612x612&w=0&k=20&c=ZOQU8oNwZryefHHSHh17xn_P_QoxuRJS-UnTVgc-luU=',
      'https://media.istockphoto.com/id/584501514/photo/wood-timber-construction-material-for-background-and-texture.jpg?s=612x612&w=0&k=20&c=0Wj3iiNg6cmU835wC60zKtRwP2vqha_XsJW7VZCxY5s=',
      'https://media.istockphoto.com/id/839879304/photo/wood-factory-stock-and-lumber-board.jpg?s=612x612&w=0&k=20&c=otNKdXAr1j6rrAMUTWw6V5Vg_M44FBEKa6JZagKrV1Q=',
      'https://media.istockphoto.com/id/1461249822/photo/piles-of-plywood-osb-and-gypsum-boards-that-are-tied-up-with-a-ribbon-metal-and-wooden.jpg?s=612x612&w=0&k=20&c=Gxxl8eU03kbIh_I4o9i6OHQSVtMklPapOBQ67D6NeDM=',
    ],
    price: 'From 2 KES/sheet',
    basePrice: 2,
    unit: 'sheet',
  },
  {
    id: 5,
    name: 'Ceramic Tiles',
    category: 'Finishing Materials',
    description: 'Premium ceramic tiles for walls and floors with various designs and finishes.',
    images: [
      'https://media.istockphoto.com/id/1135678299/photo/sample-of-wood-chipboard-wooden-laminate-veneer-material-for-interior-architecture-and.jpg?s=612x612&w=0&k=20&c=V7tdAgBo-2PwfQZiSM6WBy8qtuYU_lEdr6JQY8T25Gg=',
      'https://media.istockphoto.com/id/636013786/photo/tile-samples-in-store.jpg?s=612x612&w=0&k=20&c=k5AuFql9TkTZvJgEAQLyoyIGn5z2NZnaMgdcMKTmqc0=',
      'https://media.istockphoto.com/id/1067020710/photo/close-up-of-kitchen-countertop-samples.jpg?s=612x612&w=0&k=20&c=uKk_ttH-zci1Gb7og2FptiIsTWAl_YYkgwAqSaO630Y=',
      'https://media.istockphoto.com/id/1858944862/photo/creative-palette-composition-of-interior-material-samples-mood-board-contains-multi-texture.jpg?s=612x612&w=0&k=20&c=MUX0DwibIG2vQ0o2N4WOTacF7cLlQIt9CxgPwaG21kg=',
      'https://media.istockphoto.com/id/1412275531/photo/porcelain-tiles-in-different-colors.jpg?s=612x612&w=0&k=20&c=UJkGzYrVcWZqWZqWZqWZqWZqWZqWZqWZqWZqWZqWZq=',
    ],
    price: 'From 2 KES/m²',
    basePrice: 2,
    unit: 'm²',
  },
  {
    id: 6,
    name: 'PVC Pipes & Fittings',
    category: 'Plumbing Materials',
    description: 'Durable PVC pipes and fittings for water supply and drainage systems.',
    images: [
      'https://images.pexels.com/photos/4871262/pexels-photo-4871262.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://media.istockphoto.com/id/504899590/photo/work-tool-with-plan.jpg?s=612x612&w=0&k=20&c=TMBghsGiG5MmrjZxH6pd637xLF6Wvo-lCU8rOEF0OCw=',
      'https://media.istockphoto.com/id/172246480/photo/end-view-of-groups-of-different-sized-blue-and-yellow-tubes.jpg?s=612x612&w=0&k=20&c=GSSOutizKO_YlwotnoR7xdglfX3GLZlFTvrkT8dsWps=',
      'https://media.istockphoto.com/id/1481196597/photo/kitchen-sink-area-with-black-square-matte-sink-tap-in-contemporary-style-matte-black-and.jpg?s=612x612&w=0&k=20&c=FNajOL9xApAJxT8A3_niRnVtma5KYbj_xyOfkNm14uw=',
      'https://media.istockphoto.com/id/913678910/photo/basin-siphon-or-sink-drain-in-a-bathroom.jpg?s=612x612&w=0&k=20&c=mi3ZTPovH8i1mitXSEoYBWGHGVoaAuWrTvdIM6-RN0E=',
    ],
    price: 'From 2 KES/meter',
    basePrice: 2,
    unit: 'meter',
  },
  {
    id: 7,
    name: 'Paint & Coatings',
    category: 'Finishing Materials',
    description: 'Eco-friendly paints and coatings for interior and exterior applications.',
    images: [
      'https://media.istockphoto.com/id/609811204/photo/colorful-powder-coating.jpg?s=612x612&w=0&k=20&c=93mknVZ2rL0EqRc2ILeS32AH2vHgjF30PbxzSM4izSM=',
      'https://media.istockphoto.com/id/147916385/photo/do-it-yourself.jpg?s=612x612&w=0&k=20&c=WiykBL_vP2mTTWRmv0xMZr0xVPNg1_ICRH_fc1dES5o=',
      'https://media.istockphoto.com/id/1858339006/photo/can-and-brush-with-wood-stain-on-wooden-surface-flat-lay-space-for-text.jpg?s=612x612&w=0&k=20&c=mm82PYzbREalCaoWctAsSePg9oBa9L1kvhpo8eyzgQo=',
      'https://media.istockphoto.com/id/2172315129/photo/hands-staining-wooden-surface-with-brush-and-brown-wood-stain-for-home-improvement-project.jpg?s=612x612&w=0&k=20&c=_m8nbmYlFBClCJMDleraAqyV3pTWmZiRaU7tO7uEYSM=',
      'https://media.istockphoto.com/id/1456196829/photo/buckets-of-multi-coloured-paint-3d-rendering-digital-illustration-of-vibrant-dye-for.jpg?s=612x612&w=0&k=20&c=lfhorQvEcCxVgfCQfPRFLWuOnlaB1bFmQb9onrIHC0U=',
    ],
    price: 'From 2 KES/liter',
    basePrice: 2,
    unit: 'liter',
  },
  {
    id: 8,
    name: 'Electrical Wiring',
    category: 'Electrical Materials',
    description: 'Certified electrical wiring and cables meeting international safety standards.',
    images: [
      'https://media.istockphoto.com/id/1365566381/photo/copper-cable-wire-used-in-electrical-installation.jpg?s=612x612&w=0&k=20&c=nEiYMDmHZdgPmcBvdE8JisVBRPjcNhScAnRnZ_K8wTQ=',
      'https://media.istockphoto.com/id/1499848299/photo/group-electric-wires.jpg?s=612x612&w=0&k=20&c=BZbmcBJkKZqMNaim45ofXmahBLUrkmcKW6HQ14KV-jQ=',
      'https://media.istockphoto.com/id/1499848462/photo/group-electric-wires.jpg?s=612x612&w=0&k=20&c=bl5q2YadLAEaCw5qr7C1z8BBw_qFlg_LLFoj4iQjclw=',
      'https://media.istockphoto.com/id/1281799511/photo/electrical-copper-cable-cross-section.jpg?s=612x612&w=0&k=20&c=NjMlFvnH-r0gtrtillimOrRRdAJo6rmfi-aj-LozfKU=',
      'https://media.istockphoto.com/id/1144149568/photo/close-up-not-packed-tangled-wires-abstract-background-untidy-coil-of-lan-power-network-optic.jpg?s=612x612&w=0&k=20&c=uKO-Ym1CYUtO2LHj5uJgc-Yg1PzKYPDV773wVejNch0=',
    ],
    price: 'From 10 KES/meter',
    basePrice: 10,
    unit: 'meter',
  },
  {
    id: 9,
    name: 'Glass & Glazing',
    category: 'Finishing Materials',
    description: 'Energy-efficient glass solutions for windows and doors with thermal insulation.',
    images: [
      'https://images.pexels.com/photos/5419384/pexels-photo-5419384.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://media.istockphoto.com/id/1488184604/photo/home-interior-material-samples-selection-contains-brushed-stainless-metallic-laminated-wooden.jpg?s=612x612&w=0&k=20&c=sjVg80vyNgg8NNPNkXRtznRdSCh2q5kpVVxj76FcIRg=',
      'https://media.istockphoto.com/id/623060432/photo/double-glazing-thermal-pane-glass.jpg?s=612x612&w=0&k=20&c=TpPf5XhGyiIG3ZaWtti_1jsWSLAaB-J2pnXkFIaOb5M=',
      'https://media.istockphoto.com/id/534500443/photo/laying-ceramic-tiles.jpg?s=612x612&w=0&k=20&c=8_utjR0595QS6Uc3Qfyuv_Y8-f7VE6eFqpaKKWtdl2U=',
      'https://media.istockphoto.com/id/1337801722/photo/black-kitchen-design-with-counter-and-empty-wall.jpg?s=612x612&w=0&k=20&c=NWgFOSM1fNN_7thOEqgCfY58qmSuMm8r9kbksOsOA_M=',
    ],
    price: 'From 2 KES/m²',
    basePrice: 2,
    unit: 'm²',
  },
];

// Helper component for image slideshow inside each card
const SupplyCard = ({ supply, onOrder }: { supply: Supply; onOrder: (supply: Supply) => void }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === supply.images.length - 1 ? 0 : prev + 1));
    }, 4000); // change image every 3 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, [supply.images.length]); // re-run if number of images changes (unlikely)

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? supply.images.length - 1 : prev - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === supply.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
      <div className="relative h-56 overflow-hidden bg-gray-200">
        <img
          src={supply.images[currentIndex]}
          alt={supply.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Navigation arrows (visible on hover) */}
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Image indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {supply.images.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                idx === currentIndex ? 'bg-orange-500 w-3' : 'bg-white/70'
              }`}
            />
          ))}
        </div>

        <div className="absolute top-4 right-4">
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {supply.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{supply.name}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {supply.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-orange-500 font-bold text-lg">{supply.price}</span>
          <button
            onClick={() => onOrder(supply)}
            className="bg-slate-900 hover:bg-orange-500 text-white p-2 rounded-lg transition-colors"
            aria-label={`Order ${supply.name}`}
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export function Supplies() {
  const [selectedSupply, setSelectedSupply] = useState<Supply | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const openModal = (supply: Supply) => {
    setSelectedSupply(supply);
    setQuantity(1);
    setPhone('');
    setMessage('');
  };

  const closeModal = () => {
    setSelectedSupply(null);
  };

  const handlePayment = async () => {
    if (!selectedSupply) return;
    if (!phone || phone.length < 10) {
      setMessage('Please enter a valid phone number (e.g. 0712345678)');
      return;
    }

    setLoading(true);
    setMessage('');

    const totalAmount = selectedSupply.basePrice * quantity;

    try {
      const response = await fetch('http://localhost/billbuild/api/stk_push.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          amount: totalAmount,
          supplyId: selectedSupply.id,
          supplyName: selectedSupply.name,
          quantity,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setMessage('STK push sent! Please check your phone and enter PIN.');
      } else {
        setMessage('Payment failed: ' + data.error);
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="supplies" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 flex items-center justify-center gap-3">
            <Package className="h-10 w-10 text-orange-500" />
            Construction Materials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Quality construction materials and supplies available for delivery to your project site
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supplies.map((supply) => (
            <SupplyCard key={supply.id} supply={supply} onOrder={openModal} />
          ))}
        </div>

        {/* Quote Section */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-8 mt-16 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Need Custom Quotes?</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Contact our sales team for bulk orders, custom specifications, and competitive pricing
          </p>
          <button className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors">
            Request Quote
          </button>
        </div>
      </div>

      {/* Payment Modal */}
      {selectedSupply && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">Order {selectedSupply.name}</h3>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity ({selectedSupply.unit})
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                M-Pesa Phone Number
              </label>
              <input
                type="tel"
                placeholder="e.g. 0712345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="mb-6">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span className="text-orange-500">
                  KES {selectedSupply.basePrice * quantity}
                </span>
              </div>
            </div>

            {message && (
              <div className={`mb-4 text-sm ${message.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                {message}
              </div>
            )}

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Pay with M-Pesa'}
            </button>

            <p className="text-xs text-gray-500 mt-4 text-center">
              You will receive an STK push on your phone to complete payment.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

