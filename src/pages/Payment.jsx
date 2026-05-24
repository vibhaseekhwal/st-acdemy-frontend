import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CreditCard, CheckCircle, Loader2, AlertTriangle, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  getTrainingPaymentInfo,
  createPaymentOrder,
  verifyPayment,
} from "../apiRoutes/paymentRoutes";

const Payment = () => {
  const navigate = useNavigate();

  const [paymentInfo, setPaymentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPaymentInfo = async () => {
      try {
        const data = await getTrainingPaymentInfo();
        setPaymentInfo(data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load payment details");
        toast.error("Could not fetch payment information");
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentInfo();
  }, []);

  const handlePayment = async () => {
    if (!paymentInfo?.training?.feesAmount) return;

    setProcessing(true);

    try {
      const orderRes = await createPaymentOrder();
      const { orderId, amount, currency, key, paymentId: mongoPaymentId } = orderRes;

      const options = {
        key,
        amount,
        currency: currency || "INR",
        name: "ST Academy",
        description: "Training Program Fees",
        order_id: orderId,
        handler: async function (response) {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              paymentId: mongoPaymentId,
            });

            toast.success("Payment Successful!");
            const updated = await getTrainingPaymentInfo();
            setPaymentInfo(updated);
          } catch (verifyErr) {
            console.error("Verify failed:", verifyErr);
            toast.error("Verification failed – contact support");
          }
        },
        prefill: {
          name: paymentInfo?.user?.name || "",
          email: paymentInfo?.user?.email || "",
          contact: paymentInfo?.user?.phone || "",
        },
        theme: { color: "#0B1C2D" },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Payment initiation failed");
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
        <div className="text-center">
          <Loader2 className="h-14 w-14 animate-spin text-[#0B1C2D] mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900">Loading Payment Details...</h2>
          <p className="text-gray-600 mt-3 text-sm sm:text-base">Please wait a moment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 max-w-md w-full text-center"
        >
          <AlertTriangle className="h-14 w-14 text-red-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops!</h2>
          <p className="text-gray-700 mb-8 text-sm sm:text-base">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto px-10 py-4 bg-[#0B1C2D] text-white rounded-xl font-bold hover:bg-[#0B1C2D]/90 transition shadow-lg"
          >
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  const { user, training } = paymentInfo || {};
  const isPaid = training?.feesStatus === "PAID";
  const isEligible = training?.status === "SELECTED" && training?.feesStatus === "PENDING";

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-3">
            Training Enrollment Payment
          </h1>
          <p className="text-lg sm:text-xl text-gray-700">
            Secure your spot in ST Academy Training Program
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl overflow-hidden border border-gray-100"
        >
          {/* User Summary - Responsive */}
          <div className="bg-gradient-to-r from-[#0B1C2D] to-indigo-900 text-white p-6 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="text-xs sm:text-sm opacity-80 mb-1">Name</p>
                <p className="text-lg sm:text-xl font-bold">{user?.name || "—"}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm opacity-80 mb-1">Email</p>
                <p className="text-base sm:text-lg break-all">{user?.email || "—"}</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm opacity-80 mb-1">Status</p>
                <p className="text-lg sm:text-xl font-bold capitalize">
                  {user?.applicationStatus || "—"}
                </p>
              </div>
            </div>
          </div>

          {/* Content - Responsive padding */}
          <div className="p-6 sm:p-8 md:p-12">
            {isPaid ? (
              <div className=" bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl p-8 sm:p-12 text-center">
                <CheckCircle className="w-20 h-20 sm:w-24 sm:h-24 text-green-600 mx-auto mb-6 sm:mb-8" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-800 mb-4 sm:mb-6">
                  Payment Successful!
                </h2>
                <p className="text-lg sm:text-xl md:text-2xl text-green-700 mb-6 sm:mb-8">
                  Congratulations! Your training enrollment is now confirmed.
                </p>
                {/* <div className="inline-block bg-white rounded-2xl px-8 sm:px-12 py-6 sm:py-8 shadow-md">
                  <p className="text-base sm:text-lg text-gray-600 mb-2">Amount Paid</p>
                  <p className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-green-700">
                    ₹{training.feesAmount?.toLocaleString("en-IN") || "0"}
                  </p>
                </div> */}
                <button
                  onClick={() => navigate("/dashboard")}
                  className="mt-8 sm:mt-10 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 sm:px-12 py-4 sm:py-5 bg-[#0B1C2D] text-white rounded-full font-bold text-lg sm:text-xl hover:bg-[#0B1C2D]/90 transition shadow-lg"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            ) : isEligible ? (
              <div className="space-y-8 sm:space-y-12">
                <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl p-8 sm:p-10 text-center">
                  <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 text-green-600 mx-auto mb-6" />
                  <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
                    You're Selected!
                  </h2>
                  <p className="text-lg sm:text-xl text-green-700 mb-6">
                    Pay the training fees to confirm your enrollment
                  </p>

                  <div className="inline-block bg-white rounded-2xl px-8 sm:px-12 py-6 sm:py-8 shadow-lg">
                    <p className="text-base sm:text-lg text-gray-600 mb-2">Amount to Pay</p>
                    <p className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#0B1C2D]">
                      ₹{training.feesAmount?.toLocaleString("en-IN") || "0"}
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={handlePayment}
                    disabled={processing}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 sm:gap-4 px-10 sm:px-16 py-5 sm:py-6 rounded-full text-xl sm:text-2xl md:text-3xl font-bold transition-all shadow-2xl ${
                      processing
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-gradient-to-r from-green-600 to-emerald-600 hover:scale-[1.03] hover:shadow-green-500/40 text-white"
                    }`}
                  >
                    {processing ? (
                      <>
                        <Loader2 className="w-8 h-8 sm:w-10 sm:h-10 animate-spin" />
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-8 h-8 sm:w-10 sm:h-10" />
                        Pay Now
                      </>
                    )}
                  </button>

                  <p className="mt-4 sm:mt-6 text-gray-600 text-sm sm:text-base">
                    100% Secure • Powered by Razorpay (Test Mode)
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-2xl p-8 sm:p-12 text-center">
                <AlertTriangle className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-600 mx-auto mb-6" />
                <h2 className="text-3xl sm:text-4xl font-bold text-yellow-800 mb-4 sm:mb-6">
                  Not Eligible Yet
                </h2>
                <p className="text-lg sm:text-xl text-yellow-700 max-w-3xl mx-auto">
                  {training?.status === "NOT_SELECTED"
                    ? "You have not been selected for the training program."
                    : training?.feesStatus === "PAID"
                    ? "Your fees have already been paid successfully."
                    : "Your application is still in progress. Please complete previous stages."}
                </p>

                <button
                  onClick={() => navigate("/dashboard")}
                  className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 sm:px-12 py-5 bg-[#0B1C2D] text-white rounded-full font-bold text-lg sm:text-xl hover:bg-[#0B1C2D]/90 transition shadow-lg"
                >
                  Back to Dashboard
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Payment;