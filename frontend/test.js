                           
 //   Step 1: User Input :-    
 //   Input :- [What is LLM]
 


//   Step 2: Tokenziation  :-
//   Tokenziation perform 2 major task :-
//   1. Split the text in the form of Token
//   ["What", "is", "LLM"]
//   2. Mapping the each token ID according to Vacab
//   [1903,2045,5379]
    //  (This Token are illustrative)


 
// Step 3: Embedding Layer :-
// The Embedding Layer converts Token IDs into dense numerical vectors
// using a learned Embedding Matrix.
// These vectors capture semantic meaning and relationships between tokens.
// Token IDs themselves are only identifiers and do not contain any meaning.
// The Embedding Layer learns useful features and properties of tokens
// so that similar words have similar vector representations.
// Example:
// Token ID 102 ≠ meaning
// Embedding Vector [0.23, -1.45, 0.67, ...] contains learned features
// that help the model understand relationships between words.



//   Step 4: Positional Information :-
    // Positional Information helps the model understand 
    // the order and position of tokens in a sequence.
    // Example :- Dog bites man
    //            Man bites Dog 



//    Step 5: Transformer Block :-