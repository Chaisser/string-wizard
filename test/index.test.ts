import { describe, it, expect } from 'vitest';
import {
  camelCase,
  snakeCase,
  kebabCase,
  pascalCase,
  capitalize,
  truncate,
  slugify,
  trim,
  trimAll,
  isEmpty,
  reverse,
  padLeft,
  padRight,
  wordCount,
  isPalindrome,
  alphanumeric,
  count,
  shuffle,
  initials,
  random,
  titleCase
} from '../src/index';

describe('string-wizard', () => {
  describe('camelCase', () => {
    it('converts snake_case to camelCase', () => {
      expect(camelCase('hello_world')).toBe('helloWorld');
    });

    it('converts kebab-case to camelCase', () => {
      expect(camelCase('hello-world')).toBe('helloWorld');
    });

    it('converts space separated to camelCase', () => {
      expect(camelCase('hello world')).toBe('helloWorld');
    });

    it('handles empty string', () => {
      expect(camelCase('')).toBe('');
    });

    it('handles already camelCase', () => {
      expect(camelCase('helloWorld')).toBe('helloWorld');
    });
  });

  describe('snakeCase', () => {
    it('converts camelCase to snake_case', () => {
      expect(snakeCase('helloWorld')).toBe('hello_world');
    });

    it('converts kebab-case to snake_case', () => {
      expect(snakeCase('hello-world')).toBe('hello_world');
    });

    it('converts spaces to underscores', () => {
      expect(snakeCase('hello world')).toBe('hello_world');
    });
  });

  describe('kebabCase', () => {
    it('converts camelCase to kebab-case', () => {
      expect(kebabCase('helloWorld')).toBe('hello-world');
    });

    it('converts snake_case to kebab-case', () => {
      expect(kebabCase('hello_world')).toBe('hello-world');
    });

    it('converts spaces to hyphens', () => {
      expect(kebabCase('hello world')).toBe('hello-world');
    });
  });

  describe('pascalCase', () => {
    it('converts string to PascalCase', () => {
      expect(pascalCase('hello world')).toBe('HelloWorld');
    });

    it('handles camelCase', () => {
      expect(pascalCase('helloWorld')).toBe('HelloWorld');
    });
  });

  describe('capitalize', () => {
    it('capitalizes first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    it('lowercases rest of string', () => {
      expect(capitalize('HELLO')).toBe('Hello');
    });

    it('handles empty string', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('truncate', () => {
    it('truncates long string', () => {
      expect(truncate('Hello world', 8)).toBe('Hello...');
    });

    it('returns original if shorter than limit', () => {
      expect(truncate('Hi', 10)).toBe('Hi');
    });

    it('uses custom suffix', () => {
      expect(truncate('Hello world', 10, ' ***')).toBe('Hello ***');
    });
  });

  describe('slugify', () => {
    it('converts to URL-friendly slug', () => {
      expect(slugify('Hello World!')).toBe('hello-world');
    });

    it('removes special characters', () => {
      expect(slugify('Hello @ World')).toBe('hello-world');
    });

    it('handles multiple spaces', () => {
      expect(slugify('Hello    World')).toBe('hello-world');
    });

    it('handles accented characters', () => {
      expect(slugify('café')).toBe('cafe');
    });
  });

  describe('trim', () => {
    it('removes whitespace from ends', () => {
      expect(trim('  hello  ')).toBe('hello');
    });

    it('handles only spaces', () => {
      expect(trim('   ')).toBe('');
    });
  });

  describe('trimAll', () => {
    it('removes all whitespace', () => {
      expect(trimAll('hello world test')).toBe('helloworldtest');
    });
  });

  describe('isEmpty', () => {
    it('returns true for empty string', () => {
      expect(isEmpty('')).toBe(true);
    });

    it('returns true for whitespace only', () => {
      expect(isEmpty('   ')).toBe(true);
    });

    it('returns true for null', () => {
      expect(isEmpty(null)).toBe(true);
    });

    it('returns true for undefined', () => {
      expect(isEmpty(undefined)).toBe(true);
    });

    it('returns false for non-empty string', () => {
      expect(isEmpty('hello')).toBe(false);
    });
  });

  describe('reverse', () => {
    it('reverses string', () => {
      expect(reverse('hello')).toBe('olleh');
    });

    it('handles empty string', () => {
      expect(reverse('')).toBe('');
    });
  });

  describe('padLeft', () => {
    it('pads with spaces', () => {
      expect(padLeft('hello', 8)).toBe('   hello');
    });

    it('pads with custom char', () => {
      expect(padLeft('5', 3, '0')).toBe('005');
    });

    it('does not pad if string is long enough', () => {
      expect(padLeft('hello', 3)).toBe('hello');
    });
  });

  describe('padRight', () => {
    it('pads with spaces', () => {
      expect(padRight('hello', 8)).toBe('hello   ');
    });

    it('pads with custom char', () => {
      expect(padRight('hello', 8, '.')).toBe('hello...');
    });
  });

  describe('wordCount', () => {
    it('counts words', () => {
      expect(wordCount('hello world test')).toBe(3);
    });

    it('handles multiple spaces', () => {
      expect(wordCount('hello   world')).toBe(2);
    });

    it('returns 0 for empty string', () => {
      expect(wordCount('')).toBe(0);
    });
  });

  describe('isPalindrome', () => {
    it('returns true for palindrome', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });

    it('returns true for phrase palindrome', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    });

    it('returns false for non-palindrome', () => {
      expect(isPalindrome('hello')).toBe(false);
    });
  });

  describe('alphanumeric', () => {
    it('removes non-alphanumeric characters', () => {
      expect(alphanumeric('hello@world!123')).toBe('helloworld123');
    });

    it('preserves only alphanumeric', () => {
      expect(alphanumeric('abc123')).toBe('abc123');
    });
  });

  describe('count', () => {
    it('counts occurrences', () => {
      expect(count('hello hello world', 'hello')).toBe(2);
    });

    it('returns 0 for no matches', () => {
      expect(count('hello world', 'test')).toBe(0);
    });

    it('handles overlapping patterns', () => {
      expect(count('aaa', 'aa')).toBe(2);
    });
  });

  describe('shuffle', () => {
    it('shuffles string', () => {
      const original = 'abcdef';
      const shuffled = shuffle(original);
      expect(shuffled).toHaveLength(original.length);
      expect(shuffled.split('').sort().join('')).toBe(original.split('').sort().join(''));
    });

    it('handles empty string', () => {
      expect(shuffle('')).toBe('');
    });
  });

  describe('initials', () => {
    it('gets initials from name', () => {
      expect(initials('John Doe')).toBe('JD');
    });

    it('handles three words', () => {
      expect(initials('John Jacob Jingleheimer')).toBe('JJJ');
    });

    it('handles single word', () => {
      expect(initials('Madonna')).toBe('M');
    });
  });

  describe('random', () => {
    it('generates random string of specified length', () => {
      const str = random(10);
      expect(str).toHaveLength(10);
    });

    it('uses custom character set', () => {
      const str = random(5, 'abc');
      expect(str).toHaveLength(5);
      expect([...str].every(c => 'abc'.includes(c))).toBe(true);
    });
  });

  describe('titleCase', () => {
    it('converts to title case', () => {
      expect(titleCase('hello world')).toBe('Hello World');
    });

    it('handles all caps', () => {
      expect(titleCase('HELLO WORLD')).toBe('Hello World');
    });

    it('handles minor words', () => {
      expect(titleCase('the cat in the hat')).toBe('The Cat in the Hat');
    });
  });
});
