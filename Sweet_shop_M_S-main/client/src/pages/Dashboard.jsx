import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import hero1 from '../assets/sweet_hero_1.png';
import hero2 from '../assets/sweet_hero_2.png';
import hero3 from '../assets/sweet_hero_3.png';

const Dashboard = () => {
    // State to store the list of sweets fetched from the database
    const [availableSweets, setAvailableSweets] = useState([]);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Search and Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [allCategories, setAllCategories] = useState([]);
    
    // Carousel states
    const [currentCarouselSlideIndex, setCurrentCarouselSlideIndex] = useState(0);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    const carouselImages = [hero1, hero2, hero3];

    // Effect to handle automatic carousel sliding
    useEffect(() => {
        const carouselIntervalId = setInterval(() => {
            setCurrentCarouselSlideIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
        }, 3000); 
        return () => clearInterval(carouselIntervalId);
    }, []);

    // Effect to fetch sweets and categories when search or category changes
    useEffect(() => {
        fetchSweetsFromApi();
        fetchCategoriesFromApi();
    }, [searchQuery, selectedCategory]);

    // Function to fetch all categories from the API
    const fetchCategoriesFromApi = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/categories');
            const data = await response.json();
            setAllCategories(data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    // Function to fetch sweets based on search query and selected category
    const fetchSweetsFromApi = async () => {
        let apiUrl = `?name=${searchQuery}`;
        if (selectedCategory) apiUrl += `&category=${selectedCategory}`;

        try {
            const response = await fetch(`http://localhost:5000/api/sweets/search${apiUrl}`);
            const data = await response.json();
            setAvailableSweets(data);
        } catch (error) {
            console.error('Error fetching sweets:', error);
        }
    };

    const [cartItemIds, setCartItemIds] = useState(new Set());

    useEffect(() => {
        fetchUserCart();
    }, []);

    // Function to fetch the current user's cart items
    const fetchUserCart = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/sweets/cart', {
                headers: { 'Authorization': `Bearer ${user.token}` }
            });
            if (response.ok) {
                const data = await response.json();
                const ids = new Set(data.map(item => item.sweet._id));
                setCartItemIds(ids);
            }
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    // Function to add a specific sweet to the cart
    const addItemToCart = async (sweetId) => {
        try {
            const response = await fetch('http://localhost:5000/api/sweets/cart/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify({ sweetId: sweetId, quantity: 1 })
            });
            if (response.ok) {
                setCartItemIds(prev => new Set(prev).add(sweetId));
                alert('Added to cart!');
            } else {
                const data = await response.json();
                alert(data.message);
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-xl relative z-30">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex-shrink-0 flex items-center">
                            <a href="#" className="flex items-center gap-2">
                                <img src={logo} alt="SweetSpot Logo" className="h-8 w-8 md:h-10 md:w-10 object-contain drop-shadow-sm" />
                                <span className="font-playfair font-bold text-gray-800 text-2xl md:text-3xl tracking-wide drop-shadow-sm">SweetSpot</span>
                            </a>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex flex-1 mx-8 items-center justify-between">
                            <div className="flex-1 mx-8">
                                <input
                                    type="text"
                                    placeholder="Search delicious sweets..."
                                    className="w-full py-2 px-6 border-2 border-gray-100 rounded-full focus:outline-none focus:border-saffron-start transition-colors bg-gray-50/50"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex items-center space-x-4">
                                <button onClick={() => navigate('/cart')} className="py-2 px-6 font-bold text-chocolate bg-gradient-to-r from-saffron-start to-saffron-end rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 border border-white/20 whitespace-nowrap">Cart</button>
                                <button onClick={() => { logout(); navigate('/login'); }} className="py-2 px-6 font-bold text-white bg-[#880E4F] rounded-full hover:bg-red-800 transition duration-300 shadow-md whitespace-nowrap">Log Out</button>
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-800 hover:text-saffron-start focus:outline-none">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {isMobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white px-4 pt-2 pb-4 shadow-lg border-t border-gray-100">
                        <div className="mb-4">
                            <input
                                type="text"
                                placeholder="Search sweets..."
                                className="w-full py-2 px-4 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-saffron-start bg-gray-50"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col space-y-2">
                            <button onClick={() => navigate('/cart')} className="w-full py-2 px-4 font-bold text-chocolate bg-gradient-to-r from-saffron-start to-saffron-end rounded-lg shadow-sm">Cart</button>
                            <button onClick={() => { logout(); navigate('/login'); }} className="w-full py-2 px-4 font-bold text-white bg-[#880E4F] rounded-lg shadow-sm">Log Out</button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Carousel */}
            <div className="w-full h-[30vh] md:h-[50vh] overflow-hidden relative shadow-md">
                {carouselImages.map((img, index) => (
                    <div
                        key={index}
                        className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentCarouselSlideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                        <img src={img} alt={`Delicious Sweets ${index + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>
                ))}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
                    {carouselImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentCarouselSlideIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentCarouselSlideIndex ? 'bg-white w-4' : 'bg-white/50'}`}
                        />
                    ))}
                </div>
            </div>

            <div className="container mx-auto px-2 md:px-4 py-4">
                <div className="flex justify-end mb-4">
                    <select
                        className="w-full md:w-auto py-2 px-4 border border-gray-200 rounded-lg bg-white shadow-sm focus:outline-none focus:border-saffron-start"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {allCategories.map(cat => (
                            <option key={cat._id} value={cat.name}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
                    {availableSweets.map((sweet) => (
                        <div key={sweet._id} className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-orange-100">
                            {sweet.imageUrl && <img src={sweet.imageUrl} alt={sweet.name} className="w-full h-24 sm:h-32 object-cover" />}
                            <div className="p-2 md:p-3">
                                <h3 className="text-base md:text-lg font-playfair font-bold mb-1 text-maroon truncate">{sweet.name}</h3>
                                <p className="text-chocolate/80 mb-2 font-poppins text-xs leading-tight font-medium line-clamp-2 h-8">
                                    {sweet.description === "A very Taste Indian sweet" ? "A very Tasty Indian sweet" :
                                        sweet.description === "abc.." || sweet.description === "xyz.." ? "Delicious traditional sweet made with pure ghee and premium ingredients." : sweet.description}
                                </p>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-lg font-bold text-premium-green">Rs {sweet.price}</span>
                                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${sweet.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {sweet.quantity > 0 ? `${sweet.quantity} left` : 'Out'}
                                    </span>
                                </div>
                                <button
                                    onClick={() => {
                                        if (cartItemIds.has(sweet._id)) {
                                            navigate('/cart');
                                        } else {
                                            addItemToCart(sweet._id);
                                        }
                                    }}
                                    disabled={sweet.quantity === 0}
                                    className={`w-full py-1.5 px-3 rounded-full text-sm font-bold shadow-md transition-all duration-300 transform active:scale-95 ${sweet.quantity > 0
                                        ? (cartItemIds.has(sweet._id) ? 'bg-premium-green hover:bg-green-800 text-white' : 'bg-gradient-to-r from-saffron-start to-saffron-end hover:shadow-lg text-chocolate border border-white/20')
                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    {sweet.quantity > 0
                                        ? (cartItemIds.has(sweet._id) ? 'Go to Cart' : 'Add')
                                        : 'Out of Stock'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
