import React, { useMemo, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CONTACT_EMAIL = 'abraham.zena76@gmail.com';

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
          year: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
};

const meetingTypes = [
  {
    id: 'intro',
    title: 'Intro Call',
    duration: '30 minutes',
    description: 'Quick conversation about the role or project and whether it is a fit',
    icon: 'MessageCircle',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/40',
  },
  {
    id: 'technical-review',
    title: 'Technical Discussion',
    duration: '45 minutes',
    description: 'Walk through architecture, trade-offs and implementation approach',
    icon: 'Code',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    borderColor: 'border-accent/40',
  },
  {
    id: 'project-planning',
    title: 'Project Scoping',
    duration: '60 minutes',
    description: 'Deeper session on requirements, timeline and delivery planning',
    icon: 'Calendar',
    color: 'text-success',
    bgColor: 'bg-success/10',
    borderColor: 'border-success/40',
  },
];

const timeSlots = [
  '09:00',
  '10:00',
  '11:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
];

const SchedulingSection = () => {
  const [selectedMeetingType, setSelectedMeetingType] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const availableDates = useMemo(() => getUpcomingWeekdays(6), []);

  const meeting = meetingTypes.find((m) => m.id === selectedMeetingType);
  const dateObj = availableDates.find((d) => d.date === selectedDate);
  const isComplete = Boolean(selectedMeetingType && selectedDate && selectedTime);

  const mailtoHref = isComplete
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Meeting request: ${meeting.title} — ${dateObj.label}`
      )}&body=${encodeURIComponent(
        `Hi Abraham,\n\nI'd like to request a ${meeting.title} (${meeting.duration}).\n\n` +
          `Preferred slot: ${dateObj.label} at ${selectedTime} EAT (UTC+3)\n\n` +
          `A little about what I'd like to discuss:\n\n\nBest regards,`
      )}`
    : '#';

  return (
    <section id="schedule" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Request a Meeting
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pick the slot that suits you and this will draft an email with the details
            filled in. I'll reply to confirm and send a video call link.
          </p>
        </div>

        {/* Honest framing: this is a request, not a live calendar. */}
        <div className="max-w-2xl mx-auto mb-12 flex items-start gap-3 p-4 rounded-lg bg-muted/40 border border-border">
          <Icon name="Info" size={18} className="text-muted-foreground flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            These slots are my usual working hours, not a live availability feed. Nothing is
            booked until I reply and confirm.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Meeting Types */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">1. Choose Meeting Type</h3>
            <div className="space-y-4">
              {meetingTypes.map((type) => (
                <button
                  type="button"
                  key={type.id}
                  onClick={() => setSelectedMeetingType(type.id)}
                  aria-pressed={selectedMeetingType === type.id}
                  className={`w-full text-left p-4 border rounded-xl transition-brand ${
                    selectedMeetingType === type.id
                      ? `${type.borderColor} ${type.bgColor}`
                      : 'border-border hover:border-muted bg-card/50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div
                      className={`${type.bgColor} ${type.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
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
            <h3 className="text-xl font-semibold text-foreground mb-6">2. Preferred Date</h3>
            <div className="grid grid-cols-3 gap-3">
              {availableDates.map((date) => (
                <button
                  type="button"
                  key={date.date}
                  onClick={() => setSelectedDate(date.date)}
                  aria-pressed={selectedDate === date.date}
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
              3. Preferred Time (EAT / UTC+3)
            </h3>
            <div className="space-y-2">
              {timeSlots.map((time) => (
                <button
                  type="button"
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  aria-pressed={selectedTime === time}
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

        {/* Submit */}
        <div className="mt-12 text-center">
          {isComplete ? (
            <a href={mailtoHref}>
              <Button
                variant="default"
                size="lg"
                iconName="Mail"
                iconPosition="left"
                className="bg-cta hover:bg-cta/90 text-white"
              >
                Email this request
              </Button>
            </a>
          ) : (
            <Button
              variant="default"
              size="lg"
              iconName="Mail"
              iconPosition="left"
              disabled
              className="bg-cta text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Email this request
            </Button>
          )}

          {isComplete && (
            <p className="text-sm text-muted-foreground mt-4">
              Opens your email client with {meeting.title} on {dateObj.label} at {selectedTime} EAT
              pre-filled. You can edit it before sending.
            </p>
          )}
        </div>

        {/* Meeting Info */}
        <div className="mt-16 bg-card border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Icon name="Video" size={24} className="text-primary mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Video Call</h4>
              <p className="text-sm text-muted-foreground">Google Meet or Zoom link on confirmation</p>
            </div>
            <div>
              <Icon name="Shield" size={24} className="text-accent mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Confidential</h4>
              <p className="text-sm text-muted-foreground">Discussions are kept private</p>
            </div>
            <div>
              <Icon name="Clock" size={24} className="text-success mx-auto mb-2" />
              <h4 className="font-semibold text-foreground mb-1">Flexible</h4>
              <p className="text-sm text-muted-foreground">Happy to work around other time zones</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchedulingSection;
