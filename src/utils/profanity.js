import filter from "leo-profanity";

filter.add(filter.getDictionary("en"));
filter.add(filter.getDictionary("ru").filter((word) => !word.includes(" ")));

export const cleanText = (text) => filter.clean(text);
