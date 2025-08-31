const message = `Dear Eisha,\n
Uso paba ang harana? eme pero I hope you had a great sleep and a wonderful morning hehe. I just want you to know (kahit sobrang random nito HAHHAHA) that you’re the one I’ll always cherish the most. Thank you for always being here with me, and mas lalo pa tayong naging close since naging presidents tayo ng clubs na nagcocollab.\n
I want to tell you na I’ve always liked you, and it’s because you made me feel something that I could never feel with anyone else ngunit ikaw lang <3. If you ask me why I’ve liked you, there are infinite reasons why. To be honest, I like everything about you. Pero since gusto mo 100 reasons, eto na hehe:\n
\n
💌 100 Reasons Why I Like You, Eisha\n
1. You’re a very nice person.\n
2. You’re so fun to talk to.\n
3. You’re hardworking and passionate about what you do.\n
4. You know how to make people smile.\n
5. You make everything feel lighter.\n
6. You’re genuinely kind to everyone.\n
7. You listen sincerely when someone talks.\n
8. You’re supportive in every way.\n
9. You’re very trustworthy.\n
10. You’re naturally caring.\n
11. Your laugh is contagious.\n
12. Your smile can brighten anyone’s day.\n
13. Your voice is comforting.\n
14. Your presence feels safe.\n
15. You have this glow that’s just yours.\n
16. You have pretty eyes.\n
17. You’re effortlessly beautiful.\n
18. You’re confident but humble.\n
19. You carry yourself so gracefully.\n
20. You look good in every outfit.\n
21. You’re approachable and easy to talk to.\n
22. You’re understanding.\n
23. You never judge easily.\n
24. You give good advice.\n
25. You’re smart in so many ways.\n
26. You’re trustworthy (worth repeating!).\n
27. You value friendship.\n
28. You’re patient.\n
29. You’re thoughtful.\n
30. You’re genuine.\n
31. You inspire me to be better.\n
32. You push people to do their best.\n
33. You lead with heart.\n
34. You’re dedicated to your responsibilities.\n
35. You never give up easily.\n
36. You balance fun and work well.\n
37. You’re resourceful.\n
38. You’re intelligent in both academics and life.\n
39. You have a natural leadership aura.\n
40. You’re creative.\n
41. You’re witty.\n
42. You’re funny in your own way.\n
43. You’re easy to vibe with.\n
44. You can turn boring moments into fun ones.\n
45. You know when to be serious and when to joke.\n
46. You’re not afraid to be yourself.\n
47. You’re spontaneous sometimes.\n
48. You’re adventurous.\n
49. You’re curious about things.\n
50. You make life more exciting.\n
51. You’re passionate about what you love.\n
52. You give your 100% when you commit to something.\n
53. You’re dependable.\n
54. You’re strong kahit may challenges.\n
55. You’re resilient.\n
56. You’re brave to face problems.\n
57. You’re determined.\n
58. You’re inspiring.\n
59. You have dreams and you work for them.\n
60. You’re disciplined.\n
61. You’re gentle with people.\n
62. You’re respectful.\n
63. You value family and friends.\n
64. You appreciate small things.\n
65. You say “thank you” sincerely.\n
66. You don’t take people for granted.\n
67. You’re thoughtful with your words.\n
68. You’re mindful of others’ feelings.\n
69. You’re compassionate.\n
70. You’re empathetic.\n
71. You’re unique, no one’s like you.\n
72. You stand out effortlessly.\n
73. You’re the type people don’t forget.\n
74. You have a natural charm.\n
75. You’re unforgettable.\n
76. You’re one of a kind.\n
77. You’re special in every way.\n
78. You’re irreplaceable.\n
79. You’re the person I can’t imagine not liking.\n
80. You’re you, and that’s enough reason.\n
81. You make me happy without even trying.\n
82. You make my day better just by being there.\n
83. You motivate me.\n
84. You encourage me.\n
85. You give me hope.\n
86. You make me look forward to tomorrow.\n
87. You inspire me to smile more.\n
88. You make me feel seen.\n
89. You make me feel valued.\n
90. You make me feel special.\n
91. You’re the reason I believe in genuine connections.\n
92. You made me realize what it feels like to care deeply.\n
93. You made me feel something no one else did.\n
94. You showed me what it means to trust.\n
95. You remind me that there’s goodness in the world.\n
96. Hehe ang cute mo magchat.\n
97. You’re the one I’ll always admire.\n
98. You’re the one I’ll always respect.\n
99. You’re the one I’ll always appreciate.\n
100. You’re the one I’ll always like, no matter what.\n
\n
So ayun hehe, 100 reasons why I like you. Honestly, I could still go on forever, pero baka di na matapos tong message. What matters most is that no matter what happens, my feelings for you won’t change. I promise I’ll always treat you the best and never hurt you.\n
Maybe makita mo to mamaya hehe, but I just hope you have a really great day today since it’s Sunday.\n
Wishing you the best,\n
Zane 💗`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.textContent += message.charAt(i); // ✅ fixed
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
