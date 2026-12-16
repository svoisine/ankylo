/**
 * results panel that ppears below the SearchBar input
 * 
 * five states:
 *  1. empty query + no recent searches -> "Start typing to search"
 *  2. empty query + has recent         -> shows recent, clickable
 *  3. loading (fetching results)       -> skeleton rows
 *  4. results found                    -> clickable rows, keyboard-nav'd
 *  5. no match                         -> "No players found"
 * 
 * keyboard: arrow keys move selection (hightLightedIndex). enter commits
 * parent SearchBar owns the input and passes both query and highlighted index down
 */


