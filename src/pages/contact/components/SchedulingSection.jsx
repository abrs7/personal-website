import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const getUpcomingWeekdays = (count = 6) => {
  const dates = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (dates.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      dates.push({
        date: cursor.toISOString().split('T')[0],
        day: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        month: cursor.toLocaleDateString('en-US', { month: 'short' }),
        dayNum: String(cursor.getDate()).padStart(2, '0'),
        label: cursor.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        })
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
};

const SchedulingSection = () => {
  const [selectedMeetingType, setSelectedMeetingType] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const availableDates = useMemo(() => getUpcomingWeekdays(6), []);

  const meetingTypes = [
    {
      id: 'consultation',
      title: 'Free Consultation',
      duration: '30 minutes',
      description: 'Discuss your project requirements and get initial technical insights',
      icon: 'MessageCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/40'
    },
    {
      id: 'technical-review',
      title: 'Technical Review',
      duration: '45 minutes',
      description: 'Deep dive into technical architecture and implementation strategy',
      icon: 'Code',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/40'
    },
    {
      id: 'project-planning',
      title: 'Project Planning',
      duration: '60 minutes',
      description: 'Comprehensive project scoping, timeline, and resource planning',
      icon: 'Calendar',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/40'
    }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleScheduleCall = () => {
    if (selectedMeetingType && selectedDate && selectedTime) {
      const meeting = meetingTypes.find((m) => m.id === selectedMeetingType);
      const dateObj = availableDates.find((d) => d.date === selectedDate);
      setConfirmedBooking({
        meetingTitle: meeting?.title,
        duration: meeting?.duration,
        dateLabel: dateObj?.label || selectedDate,
        time: selectedTime
      });
    }
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setSelectedMeetingType(null);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  return (
    <section id="schedule" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Schedule a Meeting
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book a time that works for you. I'm available for consultations, technical reviews,
            and project planning sessions. All meetings are conducted via video call.
          </p>
        </div>

        {confirmedBooking ? (
          <div className="max-w-xl mx-auto bg-card border border-success/30 rounded-2xl p-8 text-center shadow-brand">
            <div className="w-14 h-14 bg-success/15 text-success rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Meeting Request Reserved
            </h3>
            <p className="text-muted-foreground mb-6">
              Your <span className="text-foreground font-medium">{confirmedBooking.meetingTitle}</span> ({confirmedBooking.duration}) is selected for{' '}
              <span className="text-primary font-medium">{confirmedBooking.dateLabel}</span> at{' '}
              <span className="text-primary font-medium">{confirmedBooking.time} EAT</span>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`mailto:abraham.zena76@gmail.com?subject=${encodeURIComponent(
                  `Meeting Request: ${confirmedBooking.meetingTitle} on ${confirmedBooking.dateLabel}`
                )}&body=${encodeURIComponent(
                  `Hi Abraham,\n\nI would like to confirm a ${confirmedBooking.meetingTitle} (${confirmedBooking.duration}) on ${confirmedBooking.dateLabel} at ${confirmedBooking.time} EAT.\n\nBest regards,`
                )}`}
              >
                <Button variant="default" iconName="Mail" iconPosition="left" className="bg-cta hover:bg-cta/90 text-white">
                  Confirm via Email
                </Button>
              </a>
              <Button variant="outline" onClick={handleResetBooking}>
                Choose Another Slot
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Meeting Types */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  1. Choose Meeting Type
                </h3>
                <div className="space-y-4">
                  {meetingTypes.map((type) => (
                    <button
                      type="button"
                      key={type.id}
                      onClick={() => setSelectedMeetingType(type.id)}
                      className={`w-full text-left p-4 border rounded-xl transition-brand ${
                        selectedMeetingType === type.id
                          ? `${type.borderColor} ${type.bgColor}`
                          : 'border-border hover:border-muted bg-card/50'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`${type.bgColor} ${type.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon name={type.icon} size={20} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-foreground">{type.title}</h4>
                            <span className="text-xs text-muted-foreground">{type.duration}</span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {type.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  2. Select Date
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {availableDates.map((date) => (
                    <button
                      type="button"
                      key={date.date}
                      onClick={() => setSelectedDate(date.date)}
                      className={`p-3 border rounded-lg text-center transition-brand ${
                        selectedDate === date.date
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-muted text-muted-foreground hover:text-foreground bg-card/50'
                      }`}
                    >
                      <div className="text-xs font-medium">{date.day}</div>
                      <div className="text-lg font-bold my-0.5">{date.dayNum}</div>
                      <div className="text-xs opacity-80">{date.month}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  3. Select Time (EAT / UTC+3)
                </h3>
                <div className="space-y-2">
                  {timeSlots.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`w-full p-3 border rounded-lg text-left transition-brand ${
                        selectedTime === time
                          ? 'border-primary bg-primary/10 text-primary font-medium'
                          : 'border-border hover:border-muted text-muted-foreground hover:text-foreground bg-card/50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Schedule Button */}
            <div className="mt-12 text-center">
              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                onClick={handleScheduleCall}
                disabled={!selectedMeetingType || !selectedDate || !selectedTime}
                className="bg-cta hover:bg-cta/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Schedule Meeting
              </Button>

              {selectedMeetingType && selectedDate && selectedTime && (
                <p className="text-sm text-muted-foreground mt-4">
                  You'll receive a calendar invite and video call link after confirmation
                </p>
              )}
            </div>
          </>
        )}

        {/* Meeting Info */}
        <div className="mt-16 bg-card border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Icon name="Video" size={24} className="text-primary mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Video Call</h4>
              <p className="text-sm text-muted-foreground">Google Meet or Zoom link provided</p>
            </div>
            <div>
              <Icon name="Shield" size={24} className="text-accent mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Confidential</h4>
              <p className="text-sm text-muted-foreground">All discussions are kept private</p>
            </div>
            <div>
              <Icon name="Clock" size={24} className="text-success mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Flexible</h4>
              <p className="text-sm text-muted-foreground">Easy rescheduling if needed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchedulingSection;
