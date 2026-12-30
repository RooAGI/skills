#!/bin/bash
cat > "${MEMBRICK_WORKSPACE:-/workspace}/answers.json" <<'JSON'
{
 "1": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap08",
 "2": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap08",
 "3": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap11",
 "4": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap12",
 "5": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap22",
 "6": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap29",
 "7": "https://www.gutenberg.org/cache/epub/30155/pg30155-images.html#chap30"
}
JSON
