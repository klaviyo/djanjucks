import {
  format,
  getMonth,
  getDaysInMonth,
  isLeapYear,
  getISOWeekYear,
  getDay,
  getDayOfYear
} from 'date-fns';

const DATE_FORMAT_REGEX = /([aAbBcdDeEfFgGhHiIjlLmMnNoOPrsStTUuwWyYzZ])/;

const MONTHS_AP = {
  0: 'Jan.',
  1: 'Feb.',
  2: 'March',
  3: 'April',
  4: 'May',
  5: 'June',
  6: 'July',
  7: 'Aug.',
  8: 'Sept.',
  9: 'Oct.',
  10: 'Nov.',
  11: 'Dec.'
};

class Formatter {
  constructor(data) {
    this.data = data;
  }

  format(formatStr) {
    const pieces = [];
    for (let i = 0; i < formatStr.length; i += 1) {
      const piece = formatStr.toString()[i];
      // If supported key, format
      if (piece.match(DATE_FORMAT_REGEX) && typeof this[piece] === 'function') {
        const formatted = this[piece]();
        pieces.push(formatted);
      } else if (piece === '\\') {
        pieces.push(formatStr[i + 1]);
        i += 1;
      } else {
        pieces.push(piece);
      }
    }

    return pieces.join('');
  }
}

class TimeFormat extends Formatter {
  a() {
    const time = format(this.data, 'aaa'); // 'am' or 'pm'
    return `${time[0]}.${time[1]}.`;
  }

  A() {
    return format(this.data, 'aaa').toUpperCase(); // 'AM' or 'PM'
  }

  B() {
    throw new Error('Time format "B" not implemented.');
  }

  e() {
    return '';
  }

  f() {
    const time = [format(this.data, 'h')];
    const minutes = format(this.data, 'mm');
    if (minutes !== '00') {
      time.push(minutes);
    }
    return time.join(':');
  }

  g() {
    return format(this.data, 'h');
  }

  G() {
    return format(this.data, 'H');
  }

  h() {
    return format(this.data, 'hh');
  }

  H() {
    return format(this.data, 'HH');
  }

  i() {
    return format(this.data, 'mm');
  }

  O() {
    return '';
  }

  P() {
    const time = this.f();
    const timeArray = time.split(':');
    const range = this.a();

    if (timeArray.length === 1 && timeArray[0] === '12') {
      return range === 'a.m.' ? 'midnight' : 'noon';
    }

    return `${time} ${range}`;
  }

  s() {
    return format(this.data, 'ss');
  }

  T() {
    return '';
  }

  u() {
    return format(this.data, 'SSS');
  }

  Z() {
    return '';
  }
}

class DateFormat extends TimeFormat {
  b() {
    return format(this.data, 'MMM').toLowerCase();
  }

  c() {
    return '';
  }

  d() {
    // Day of month with leading zeros (01-31)
    return format(this.data, 'dd');
  }

  D() {
    // Abbreviated weekday name (Mon, Tue, etc.)
    return format(this.data, 'EEE');
  }

  E() {
    // Does not implement alternative month names
    return format(this.data, 'MMMM');
  }

  F() {
    return format(this.data, 'MMMM');
  }

  I() {
    return '';
  }

  j() {
    // Day of month without leading zeros (1-31)
    return format(this.data, 'd');
  }

  l() {
    // Full weekday name (Monday, Tuesday, etc.)
    return format(this.data, 'EEEE');
  }

  L() {
    return isLeapYear(this.data);
  }

  m() {
    return format(this.data, 'MM');
  }

  M() {
    return format(this.data, 'MMM');
  }

  n() {
    return format(this.data, 'M');
  }

  N() {
    return MONTHS_AP[getMonth(this.data)];
  }

  o() {
    // ISO-8601 week-numbering year
    return getISOWeekYear(this.data);
  }

  r() {
    return this.format('D, j M Y H:i:s');
  }

  S() {
    // English ordinal suffix for day of month (st, nd, rd, th)
    const day = format(this.data, 'd');
    const dayWithSuffix = format(this.data, 'do');
    return dayWithSuffix.replace(day, '');
  }

  t() {
    return getDaysInMonth(this.data);
  }

  U() {
    return '';
  }

  w() {
    // Day of week (0=Sunday, 6=Saturday) - Django style
    return getDay(this.data).toString();
  }

  W() {
    // ISO-8601 week number
    return format(this.data, 'I');
  }

  y() {
    // 2-digit year
    return format(this.data, 'yy');
  }

  Y() {
    // 4-digit year
    return format(this.data, 'yyyy');
  }

  z() {
    // Day of year (1-366)
    return getDayOfYear(this.data).toString();
  }
}

export { DateFormat, TimeFormat };
