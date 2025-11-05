# List of Refactoring

### Renamed unclear variables

Any variables that had vague names were renamed to something that fit their role better. Now people will understand what they are used for.

### Used helper function to clear repeated code

Any code that was used over and over were moved into a helper function so that we can just call the helper function if the code is needed again. Helps with redeability and to save time if the code is ever needed again.

### Replaced magic strings with constants

Created named constants to avoid literal strings. If I ever need to change that constant's value, I can just change it once instead of searching for it and changing every instance of it.

### Improved semantic naming

Renamed DOM references to more descriptive names. Similar to change one, these name changes clarify what that reference is pointing to and its purpose in the code. This will help others understand what they are for if they collaborate on the code as well.

## Code still retains its original functionality and behaviors
