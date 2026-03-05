function showInfo(type){

var text="";

if(type=="java"){
text="Minecraft Java Edition is the original version of Minecraft for PC. It supports mods, custom maps and thousands of community servers. Many players like Java Edition because it allows more freedom and creativity.";
}

if(type=="bedrock"){
text="Minecraft Bedrock Edition is available on many devices like Xbox, PlayStation, Nintendo Switch, mobile and Windows. It allows cross-platform multiplayer so players from different devices can play together.";
}

if(type=="bedwars"){
text="Bedwars is one of the most popular mini-games on Minecraft servers. Teams must protect their bed while trying to destroy the enemy beds. If your bed is destroyed, you cannot respawn.";
}

if(type=="features"){
text="Minecraft features a huge open world with different biomes such as forests, deserts, mountains and oceans. Players can mine resources, craft tools, fight monsters and build anything they imagine.";
}

document.getElementById("info").innerHTML=text;

}