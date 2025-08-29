function lengthOfLongestSubstring(s) {
    let left = 0, maxLen = 0;
    const lastSeen = new Map();
  
    for (let right = 0; right < s.length; right++) {
      const ch = s[right];
      if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
        left = lastSeen.get(ch) + 1;
      }
      lastSeen.set(ch, right);
      maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
  }
  
  console.log(lengthOfLongestSubstring("Clinton")); 