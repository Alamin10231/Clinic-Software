import { useQuery } from '@tanstack/react-query';
import { getWorkingHours } from '../../api/api.js';
import { useLanguage } from '../../contexts/LanguageContext';

function formatTime(t) {
  if (!t) return '';
  // Expecting HH:MM:SS; show HH:MM
  const [hh, mm] = t.split(':');
  return `${hh}:${mm}`;
}

export default function Working() {
  const { t } = useLanguage();
  const {
    data: showhours,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['workinghours'],
    queryFn: getWorkingHours,
    retry: false, // Don't retry endlessly if 429
  });

  const FALLBACK_HOURS = [
    {
      id: 1,
      day: 'Monday',
      opening_time: '08:00:00',
      closing_time: '09:00:00',
      closed: false,
    },
    {
      id: 2,
      day: 'Tuesday',
      opening_time: '08:00:00',
      closing_time: '09:00:00',
      closed: false,
    },
    {
      id: 3,
      day: 'Wednesday',
      opening_time: '08:00:00',
      closing_time: '09:00:00',
      closed: false,
    },
    {
      id: 4,
      day: 'Thursday',
      opening_time: '08:00:00',
      closing_time: '09:00:00',
      closed: false,
    },
    {
      id: 5,
      day: 'Friday',
      opening_time: '08:00:00',
      closing_time: '09:00:00',
      closed: false,
    },
    {
      id: 6,
      day: 'Saturday',
      opening_time: '10:00:00',
      closing_time: '18:00:00',
      closed: false,
    },
    { id: 7, day: 'Sunday', closed: true },
  ];

  const displayHours = isError || !showhours ? FALLBACK_HOURS : showhours;
  return (
    <section className="w-full   rounded-xl p-6  md:p-8">
      <div className="mx-auto max-w-5xl text-center py-10">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
          <span className="text-[#00A991] ">{t.working_title_prefix}</span>{' '}
          <span>{t.working_title_suffix}</span>
        </h2>
        <p className="mt-2 text-xl lg:text-[22px] text-[#525252] py-2">
          {t.working_desc}
        </p>

        {isLoading && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-lg bg-gray-100 p-10 shadow-sm animate-pulse"
              >
                <div className="h-6 w-24 rounded bg-gray-200" />
                <div className="mt-3 h-8 w-40 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        )}
        {!isLoading && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {displayHours.map((h) => (
              <div
                key={h.id}
                className="rounded-lg bg-[#E6F6F4] backdrop-blur-sm px-6 py-10 shadow-sm"
              >
                <p className="text-gray-700 font-semibold text-2xl">{h.day}</p>
                <p className="mt-1 text-3xl font-bold text-[#525252]">
                  {h.closed
                    ? '(Closed)'
                    : `(${formatTime(h.opening_time)} - ${formatTime(
                        h.closing_time
                      )})`}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
