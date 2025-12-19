import {
  ArrowDownCircleIcon,
  BanIcon,
  CheckCircle,
  Clock,
  CoinsIcon,
  DollarSign,
  Edit,
  Eye,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  Plus,
  StarIcon,
  TrashIcon,
  TrendingUp,
  Users,
  WalletIcon,
  XCircle
} from 'lucide-react';
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import CreadentialSubmission from '../components/CredentialSubmission';
import WithdrawModal from '../components/WithdrawModal';

const MyListings = () => {
  const {
    userListings = [],
    balance = { earned: 0, withdrawn: 0, available: 0 }
  } = useSelector((state) => state.listing || {});

  const currency = import.meta.env.VITE_CURRENCY || '$';
  const navigate = useNavigate();

  const [showCredentialSubmission, setShowCredentialSubmission] = React.useState(null);
  const [showWithdrawal, setShowWithdrawal] = React.useState(false);

  const totalValue = userListings.reduce((sum, listing) => sum + (listing.price || 0), 0);
  const activeListings = userListings.filter((l) => l.status === 'active').length;
  const soldListings = userListings.filter((l) => l.status === 'sold').length;

  const formatNumber = (num) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
    return num?.toString() || '0';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="size-3.5" />;
      case 'ban':
        return <BanIcon className="size-3.5" />;
      case 'sold':
        return <DollarSign className="size-3.5" />;
      case 'inactive':
        return <XCircle className="size-3.5" />;
      default:
        return <Clock className="size-3.5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-800';
      case 'ban':
        return 'text-red-800';
      case 'sold':
        return 'text-indigo-800';
      case 'inactive':
        return 'text-gray-800';
      default:
        return 'text-gray-800';
    }
  };

  const toggleStatus = async (listingId) => {};
  const deleteListing = async (listingId) => {};
  const markAsFeatured = async (listingId) => {};

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Listings</h1>
          <p className="text-gray-600 mt-1">Manage your social media account listings</p>
        </div>
        <button
          onClick={() => navigate('/create-listing')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded font-medium flex items-center space-x-2 mt-4 md:mt-0"
        >
          <Plus className="size-4" />
          <span>New Listing</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Listings" value={userListings.length} icon={<Eye className="size-6 text-indigo-600" />} />
        <StatCard title="Active Listings" value={activeListings} icon={<CheckCircle className="size-6 text-green-600" />} />
        <StatCard title="Sold" value={soldListings} icon={<TrendingUp className="size-6 text-green-600" />} />
        <StatCard title="Total Value" value={`${currency}${totalValue.toLocaleString()}`} icon={<DollarSign className="size-6 text-yellow-600" />} />
      </div>

      {/* Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userListings.map((listing) => (
          <div
            key={listing.id}
            className="bg-white rounded-lg border border-gray-200 hover:shadow-lg shadow-gray-200/70 transition-shadow"
          >
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800">{listing.title}</h3>
              <p className="text-sm text-gray-600">@{listing.username}</p>

              <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                <div className="flex items-center gap-1">
                  <Users className="size-4 text-gray-400" />
                  <span>{formatNumber(listing.followers_count)} followers</span>
                </div>
                <span className={`flex items-center justify-end gap-1 ${getStatusColor(listing.status)}`}>
                  {getStatusIcon(listing.status)}
                  <span>{listing.status}</span>
                </span>
              </div>
            </div>

            {/* ✅ ACTION BUTTONS (ONLY ADDITION) */}
            <div className="flex items-center justify-between px-6 pb-4 border-t border-gray-200">
              <span className="text-xl font-bold text-gray-800">
                {currency}
                {listing.price.toLocaleString()}
              </span>

              <div className="flex items-center space-x-2">
                {/* Add */}
                <button
                  onClick={() => navigate('/create-listing')}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-green-600"
                  title="Add Listing"
                >
                  <Plus className="size-4" />
                </button>

                {/* Edit */}
                <button
                  onClick={() => navigate(`/edit-listing/${listing.id}`)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-indigo-600"
                  title="Edit Listing"
                >
                  <Edit className="size-4" />
                </button>

                {/* Delete */}
                {listing.status !== 'sold' && (
                  <button
                    onClick={() => deleteListing(listing.id)}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-red-500"
                    title="Delete Listing"
                  >
                    <TrashIcon className="size-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCredentialSubmission && (
        <CreadentialSubmission
          listing={showCredentialSubmission}
          onClose={() => setShowCredentialSubmission(null)}
        />
      )}

      {showWithdrawal && (
        <WithdrawModal onClose={() => setShowWithdrawal(false)} />
      )}
    </div>
  );
};

export default MyListings;
