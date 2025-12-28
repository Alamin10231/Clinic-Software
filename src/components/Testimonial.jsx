import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Star, Upload } from "lucide-react";
import { getReviews, postReviews } from "../api/api.js";
import { useLanguage } from "../contexts/LanguageContext";

export default function Testimonial() {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const {
    data: testimonialsData,
    isLoading,
    isError: isQueryError,
    error: queryError,
  } = useQuery({
    queryKey: ["reviews", page, limit],
    queryFn: () => getReviews(page, limit),
    keepPreviousData: true,
  });

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
  const API_ORIGIN = (() => {
    try {
      return new URL(API_BASE).origin;
    } catch {
      return "";
    }
  })();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [file, setFile] = useState(null);

  const { mutate, isPending, isSuccess, isError: isSubmitError } = useMutation({
    mutationFn: postReviews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      setName("");
      setEmail("");
      setComment("");
      setRating(0);
      setFile(null);
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !comment || rating === 0) return;
    if (file) {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("email", email);
      fd.append("comment", comment);
      fd.append("rating", String(rating));
      fd.append("photo", file);
      mutate(fd);
    } else {
      mutate({ name, email, comment, rating });
    }
  }

  const FALLBACK_REVIEWS = [
    {
      name: "Marcus Thompson",
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      comment: "Incredible improvement in my knee pain after just 3 weeks.",
    },
    {
      name: "Sarah Jenkins",
      photo: "https://randomuser.me/api/portraits/women/45.jpg",
      rating: 5,
      comment: "Professional, caring staff who really listen to your needs.",
    },
    {
      name: "David Chen",
      photo: "https://randomuser.me/api/portraits/men/11.jpg",
      rating: 4,
      comment: "Great facility and modern equipment. Highly recommended.",
    },
  ];

  const shouldUseFallback = isQueryError || !testimonialsData;
  const rawReviews = shouldUseFallback
    ? FALLBACK_REVIEWS
    : testimonialsData?.results
    ? testimonialsData.results
    : Array.isArray(testimonialsData)
    ? testimonialsData
    : FALLBACK_REVIEWS;

  return (
    <section className="bg-[#f8fbfd] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003d2b]">
            {t.testimonial_title}
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            {t.testimonial_desc}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left: Reviews List + Pagination */}
          <div className="w-full lg:w-2/5 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-800">
                {t.testimonial_recent}
              </h3>
              <div className="flex gap-2 text-sm text-gray-500">
                <button
                  className="bg-white border rounded px-2 py-1 hover:bg-gray-50 disabled:opacity-50"
                  disabled={page === 1 || isLoading}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  &lt;
                </button>
                <button
                  className="bg-white border rounded px-2 py-1 hover:bg-gray-50 disabled:opacity-50"
                  disabled={
                    isLoading ||
                    ((Array.isArray(testimonialsData?.results)
                      ? testimonialsData.results.length
                      : Array.isArray(testimonialsData)
                      ? testimonialsData.length
                      : 0) < limit)
                  }
                  onClick={() => setPage((p) => p + 1)}
                >
                  &gt;
                </button>
              </div>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {isLoading && !shouldUseFallback && (
                <div className="p-4 bg-white rounded-lg shadow-sm animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-1/3 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>
              )}

              {!isLoading &&
                rawReviews.map((t, idx) => (
                  <div
                    key={idx}
                    className={
                      "flex items-start gap-4 p-4 rounded-lg border border-cyan-100 bg-[#D9F2EF]" +
                      (t.ghost ? " opacity-50" : "")
                    }
                  >
                    <img
                      src={`${
                        t?.photo?.startsWith("/")
                          ? API_ORIGIN + t.photo
                          : t?.photo || ""
                      }`}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "https://via.placeholder.com/80";
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-800">
                          {t.name}
                        </span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={
                                i < t.rating
                                  ? "text-[#e67e22]"
                                  : "text-gray-300"
                              }
                              fill={i < t.rating ? "#e67e22" : "none"}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mt-1">{t.comment}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Right: Add a Review */}
          <div className="w-full lg:w-3/5 bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">{t.testimonial_add}</h3>

              {/* Rating */}
              <label className="block text-sm text-gray-600 mb-1">
                {t.testimonial_add_rating}
              </label>
              <div className="flex gap-2 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setRating(i + 1)}
                    aria-label={`Rate ${i + 1} star`}
                  >
                    <Star
                      size={18}
                      className={
                        i + 1 <= rating ? "text-[#e67e22]" : "text-gray-400"
                      }
                      fill={i + 1 <= rating ? "#e67e22" : "none"}
                    />
                  </button>
                ))}
              </div>

              {/* Name */}
              <label className="block text-sm text-gray-600 mb-1">{t.testimonial_form_name}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md h-12 px-4 bg-[#D9F2EF] border border-transparent focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100 transition-all"
                placeholder="Your name"
              />

              {/* Email */}
              <label className="block text-sm text-gray-600 mt-4 mb-1">
                {t.testimonial_form_email}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md h-12 px-4 bg-[#D9F2EF] border border-transparent focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100 transition-all"
                placeholder="name@example.com"
              />

              {/* Message */}
              <label className="block text-sm text-gray-600 mt-4 mb-1">
                {t.testimonial_form_message}
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full rounded-md min-h-[140px] p-4 bg-[#D9F2EF] border border-transparent focus:border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                placeholder="Share your experience…"
              />

              {/* Upload */}
              <label className="block text-sm text-gray-600 mt-4 mb-2">
                {t.testimonial_media}
              </label>
              <div className="border border-dashed border-teal-300 rounded-lg bg-[#D9F2EF] p-8 text-center transition-colors hover:bg-[#cbf0eb]">
                <p className="text-sm text-gray-600 mb-2">
                  {t.testimonial_drag}
                </p>
                <p className="text-sm text-gray-500 mb-4">{t.testimonial_or}</p>
                <input
                  id="fileUpload"
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                <label
                  htmlFor="fileUpload"
                  className="inline-block px-6 py-2 rounded-full border border-teal-500 text-teal-700 bg-white cursor-pointer hover:bg-teal-50 transition-all text-sm font-medium"
                >
                  {t.testimonial_browse}
                </label>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {t.testimonial_support}
              </p>

              {/* Actions */}
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex items-center gap-4"
              >
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-8 py-3 rounded-full bg-[#00A991] text-white font-medium hover:bg-[#008f7a] shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? "Submitting…" : t.testimonial_submit}
                </button>
                <button
                  type="button"
                  className="px-8 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-all"
                  onClick={() => {
                    setName("");
                    setEmail("");
                    setComment("");
                    setRating(0);
                    setFile(null);
                  }}
                >
                  {t.testimonial_cancel}
                </button>
              </form>

              {isSuccess && (
                <div className="mt-4 p-3 bg-green-50 text-green-700 rounded-lg text-sm border border-green-100">
                  {t.testimonial_submit_success}
                </div>
              )}
              {isSubmitError && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
                  {t.testimonial_submit_error}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
