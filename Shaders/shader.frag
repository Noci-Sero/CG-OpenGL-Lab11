#version 330 core

out vec4 colour;
in vec4 vCol;
in vec2 TexCoord;

uniform sampler2D texture1;
uniform sampler2D texture2;
uniform vec3 lightColour;
uniform float ambientStrength;

vec3 ambientLight() {
    vec3 ambient = ambientStrength * lightColour;
    return ambient;
}

// vec3 diffuseLight() {
//     vec3 ambient = ambientStrength * lightColour;
//     return ambient;
// }

// vec3 specularLight() {
//     vec3 ambient = ambientStrength * lightColour;
//     return ambient;
// }

void main() {
    vec4 tex1 = texture(texture1, TexCoord);
    // vec4 tex2 = texture(texture2, TexCoord);

    // colour = mix(tex1, tex2, tex2.a);
    // float ambientStrength = 0.4;
    // vec3 ambient = ambientStrength * vec3(1.0, 0.5, 0.0);
    colour = texture(texture1, TexCoord) * vec4(ambientLight(), 1.0);
}
