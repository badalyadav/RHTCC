window.templeProgramSchedule = {
  timezone: 'America/Los_Angeles',
  temple: {
    name: 'Redmond Hindu Temple',
    venue: 'Main Mandir',
    address: '18210 Redmond Way, Suite 3, Redmond, WA 98052',
  },
  dailyPrograms: [
    { id: 'morning-aarti', title: 'Morning Aarti', time: '11:30 AM', sortTime: '11:30', category: 'daily' },
    { id: 'evening-aarti', title: 'Evening Aarti', time: '7:30 PM', sortTime: '19:30', category: 'daily' },
  ],
  weeklyPrograms: [
    {
      id: 'monday-rudra',
      day: 1,
      dayLabel: 'Monday',
      title: 'Rudrak Abhishekam',
      time: '6:30–7:45 PM',
      sortTime: '18:30',
      summary: 'Abhishekam followed by Aarti and Maha Prasad.',
      flyerUrl: 'assets/flyers/every-monday-rudrak-abhishekam-peacock-jewel-centered.png',
    },
    {
      id: 'tuesday-sundarkand',
      day: 2,
      dayLabel: 'Tuesday',
      title: 'Shri Sundarkand Path',
      time: '6:00–8:00 PM',
      sortTime: '18:00',
      summary: 'Sundarkand Path followed by Aarti and Maha Prasad.',
      flyerUrl: 'assets/flyers/every-tuesday-shri-sundarkand-path-kumkum-marigold-hero-left.png',
    },
    { id: 'wednesday-ganesha', day: 3, dayLabel: 'Wednesday', title: 'Sri Ganesha Puja', time: '7:00 PM', sortTime: '19:00' },
    { id: 'thursday-vishnu', day: 4, dayLabel: 'Thursday', title: 'Vishnu Sahasranama', time: '7:00 PM', sortTime: '19:00' },
    { id: 'friday-lakshmi', day: 5, dayLabel: 'Friday', title: 'Lakshmi Puja', time: '7:00 PM', sortTime: '19:00' },
    { id: 'weekend-satsang-saturday', day: 6, dayLabel: 'Saturday', title: 'Satsang & Meditation', time: '6:00 PM', sortTime: '18:00' },
    { id: 'weekend-satsang-sunday', day: 0, dayLabel: 'Sunday', title: 'Satsang & Meditation', time: '6:00 PM', sortTime: '18:00' },
  ],
  uponRequestPrograms: [
    {
      id: 'satyanarayana-katha-upon-request',
      title: 'Satyanarayana Katha',
      scheduleLabel: 'Available upon request',
      summary: 'Arrange a Satyanarayana Katha for your family or a special occasion.',
      flyerUrl: 'assets/flyers/upon-request-satnarayan-katha-sandalwood-balanced.webp',
    },
  ],
};
