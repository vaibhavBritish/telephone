import { google } from 'googleapis';

export class CalendarService {
  private calendar;

  constructor(accessToken: string) {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    this.calendar = google.calendar({ version: 'v3', auth });
  }

  /**
   * Check availability for a specific time range
   */
  async checkAvailability(timeMin: string, timeMax: string) {
    const response = await this.calendar.freebusy.query({
      requestBody: {
        timeMin,
        timeMax,
        items: [{ id: 'primary' }],
      },
    });
    return response.data.calendars?.primary?.busy || [];
  }

  /**
   * Book a meeting
   */
  async bookMeeting(summary: string, startTime: string, endTime: string, attendeeEmail: string) {
    const event = {
      summary,
      start: { dateTime: startTime },
      end: { dateTime: endTime },
      attendees: [{ email: attendeeEmail }],
    };

    const response = await this.calendar.events.insert({
      calendarId: 'primary',
      requestBody: event,
    });

    return response.data;
  }

  /**
   * OpenAI Tool Definitions for Scheduling
   */
  static getTools() {
    return [
      {
        type: 'function',
        function: {
          name: 'check_availability',
          description: 'Check if a specific time slot is available on the calendar',
          parameters: {
            type: 'object',
            properties: {
              startTime: { type: 'string', description: 'ISO string of start time' },
              endTime: { type: 'string', description: 'ISO string of end time' },
            },
            required: ['startTime', 'endTime'],
          },
        },
      },
      {
        type: 'function',
        function: {
          name: 'book_meeting',
          description: 'Book a meeting on the calendar',
          parameters: {
            type: 'object',
            properties: {
              summary: { type: 'string', description: 'Subject of the meeting' },
              startTime: { type: 'string', description: 'ISO string of start time' },
              endTime: { type: 'string', description: 'ISO string of end time' },
              email: { type: 'string', description: 'Attendee email address' },
            },
            required: ['summary', 'startTime', 'endTime', 'email'],
          },
        },
      },
    ];
  }
}
