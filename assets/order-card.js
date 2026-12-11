// Draws the order as a recipe card with the WebNex logo.
// Every part is drawn by code, so the file always has the logo and the details.
(function () {
  "use strict";

  var PLANS = {
    onepage: { name: "OnePage", price: 7, meta: "1 page", note: "average price" },
    landing: { name: "Landing", price: 74, meta: "1 page" },
    essential: { name: "Essential", price: 89, meta: "2 pages" },
    gallery: { name: "Gallery", price: 104, meta: "2 pages" },
    starter: { name: "Starter", price: 112, meta: "3 pages" },
    split: { name: "Split", price: 127, meta: "3 pages" },
    cards: { name: "Cards", price: 134, meta: "3 pages" },
    journal: { name: "Journal", price: 142, meta: "4 pages" },
    map: { name: "Map", price: 149, meta: "4 pages" },
    catalogue: { name: "Catalogue", price: 164, meta: "5 pages" },
    event: { name: "Event", price: 172, meta: "5 pages" },
    directory: { name: "Directory", price: 179, meta: "5 pages" },
    business: { name: "Business", price: 187, meta: "6 pages" },
    video: { name: "Video", price: 202, meta: "6 pages" },
    audio: { name: "Audio", price: 209, meta: "7 pages" },
    timeline: { name: "Timeline", price: 217, meta: "7 pages" },
    multilingual: { name: "Multilingual", price: 224, meta: "8 pages" },
    lookbook: { name: "Lookbook", price: 239, meta: "8 pages" },
    studio: { name: "Studio", price: 247, meta: "9 pages" },
    motion: { name: "Motion", price: 262, meta: "9 pages" },
    press: { name: "Press", price: 269, meta: "10 pages" },
    prime: { name: "Prime", price: 277, meta: "10 pages" },
    compare: { name: "Compare", price: 284, meta: "11 pages" },
    premium: { name: "Premium", price: 299, meta: "12 pages" },
    signature: { name: "Signature", price: 337, meta: "14 pages" },
    signaturepro: { name: "Signature Pro", price: 374, meta: "16 pages" },
    custom: { name: "Custom order", price: 0, meta: "your own mix", note: "custom price" }
  };

  var EMAIL = "webnex.web@proton.me";
  var W = 1080;
  var H = 1600;
  var PAD = 80;
  var INK = "#f4f4ee";
  var MUTED = "#8d8d86";
  var FAINT = "#5d5d57";
  var RULE = "#2a2a2a";
  var FONT = 'Archivo, "Helvetica Neue", Arial, sans-serif';
  var MONO = '"JetBrains Mono", "Courier New", monospace';

  // The real logo file, carried inside this script, so the picture always has it.
  var LOGO_DATA = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlgAAACpCAYAAAD3N0NJAABVGElEQVR42u2debhcVZX2f+tU3YSEGQIEwhjGMM8ggrSz3djt2LZ24/A5tqio3Wo3zgM2KM6KItJqi9I2tijtAKgog8ogM4SEJEBCIAOQMGQg5FbV+v7Ya1ObQ8236pxTt/b7PPXcDHXvrXPOHt691rveJUTkClUtiUhVVV8AnAE8CUi8MxEREREREV1BgCeANcAjwOPAUmAecCewXEQ2BPtvYt9TExHt94cpx+cxcAIlbR6c/78VwGFAKd61iIiIiIiI/m3FRraWqOqNwEXAtSLycBjs6DfRipGSARIrQESk1opk+f9T1RnATcAsGwz+2dTsaxLvakRERERERFsypak9s9H+eT9wNfB/wP+JyPp+E61IsAZPtLYXkQebkSwjYgDbA7cAMwOCpfEZRURERERE9IV41YCqEa4wg3c7cDbwPyLyaCjfmcgvjFGRAUSuPGlS1VOBq1V1L4tSNbrfiRGvXYEZQcTKE+A/4CJbYToxIiIiIiIigq4CSp5YJUa0xoEKcBBwDnCdqn5AVcumjS4FQZBIsApEtL4PfBXYBzhfVbdy//wU+UpUtQzUVHUKcLo9eE+wngDeJCLPE5EjcAJ4SRGwiIiIiIiIiO5IVoLTO48F+27V9uuzgCtV9TkiUm0RHIkEK0fMsq/juOjUXhapEpw4qyYiFXsGXwBeFIQuBZgnIv9lDLpk7Hqj/X+MZEVERERERPQHnnDVcBGt44DfqerXVHUL01KXogaLYlQNquoewAm49N5SEXkseM804FgjYe8Ajjdy5R9wAiwDDhSRR+x7XghcFp9bRERERETEQFELAlDXASeLyCJLHVYiwSpuZSHAJrgy0ZfY3ytGriT1cH8JfA2YDnwW2D8+t4iIiIiIiExE8VVcCnEl8GYR+XU34ve4UQ+WTPl0nvoKwiDCtSXwC+DZxHRtREREREREEeGzSxuBU0TkPzuNZEWCla97+7OBKwNy5f07CGwaEurC9mhCGhERERERQeYpQ7HXWzslWZFg5WhCan+9Cieoq+AqGpo91IiIiIiIiIj8UoZ+X36DiFzQjmTFVjk5wFKEJRGpqOrVuDThGLAIuN4e4N7AMfZQNxKjVxEREREREd0W8vUrSCGBPvp8VX1MRH7VSpMVCVa+Dx5gKq5H0j8DvxKRxy3KVQbejhO5T4m3KyIiIiIioidUAg8smaCdg88sfVdVjxORu1U1EZFaTBFSmDRhYt4arwBWichVQXdv/MNS1ZNw1YYbGgjh4/OLiIiIiIiop/C2BLYBNgN2wWWDSinR+kSJlhe+/xl4Hs7vUvvZKDqiv4SrHFryW8udWFkYERERERHR2766qaoebu1vLlfVqtZR0YnBf//pYXCEGAEpViQrjFg1+f/4nCIiIiIiIjqPZD0joqSqRwFvAV4DbM3ECskUl3osAyeKyNX9aBAdEREREREREVH4in3r+1sKI0yqupeqXhhEo6o9RrHG7esfLQsVs04RERERERERo5cxCnsKquqbVHXlBFOG/vte5X0u452OiIiIiIiIGFWildif56jq7RMgWT76dZeqbmZRsyjriYiIiIiIiBjd4jL7urOqzp1AutATs3cQo1gRERERERERkWQ5MqSqe6jqbT1GsiqqWlPVq03vFSNYEREREREREZFk2ddDVHWdEaZqD6nCjap6uP+ZUfEeERERERERwQi3r6taX8FbgQ/jTES7NQ1VXMu7d8Q7GhERERERERHxzEjWRT3osfx7V6jqtvFuRkREREREREQ8nWAdEeiquoF//3Phmb3tIiIiIiIiIiIY0VRhIiI3ApeZw3s3zuw1SxUeGwlWRERERERERMQzWwieiWvinHSpxxLg2aoqkWBFRERERERERPBUFArgT8AtRpg6JVieU+0HbBkJVkRERERERESESxOqNW2uAX/h6Q2kO8UOwDaRYEVEREREREREPBN/TKUNO0kPKrAZsHckWBERERERERERPM3TCuAGYB3d6bD8+w6KBCsiIiIiIiIi4pkk6QFgdZdpQq/h2i0SrIiIiIiIiIgI6jos+7oe2NDjj4mtciIiIiIiIiIieLrpqNddPdijzUP0wYqIiIiIiIiIaIKNPVYSlsvx3rW3zU8x06oPH8b7o0kPJmz02RCuJiI1e1aS42fJ49pbjkU7gSVDoHMA0KLNqwGM76fG6ySfo5NhbA4KtfC+5LyGis276iTYC1re54mkCYGZXVYSeoxFgtXGNr/Z4hBJFthGUSvys4o6AqpDGJZPArKseZGvQY3vLNePIs3RYR+bo/R8RvU60nNUVacC03o8OK4tj3j0peHCHdzc5wBbAhVb8KcA14jISjMiq45qbtruz37AHJwIUHKIfowBy0TkBlV9NrCtLdoyAhUuZeAWEVmS3rCD57MDcFSw8ElBPvsG4EngCfvzE8AKEXmi2cYbRCgHHkFOje/9cO0ypA/XPQW4QUSWDppkBddwEDC7T9fQzbz8s4g81GJsbgqcYONYRyTirMDVIvJ4cB+OAHbO8PmEKAFrROQPfRhnuwGH5nQdpCr4pgHXisiyCcwz/7y2Nw7QzfrpI7NLy5NNkNbJzQzEa61uUBV4CXBa6v9uUtUXisjqBinEWhYn0w4+f7NQZz8/wxjwI+DwnB/9h82r5CfAjiPGdV8PLLGFspJaOCvA3wNfL/Dnr9qCvBFYo6qPAQuBe4DFwAJgPrA0PMwE825Q883P/9OBV/X5Z1+vqicAFVVl0CQLONuITNY4EnioQdre39vDgEtGbL5uMML+uJHQjbbHnJ4nIVHV2Y0Oap1Gm+3rj4BnF+Q+L7fxxwRkI36P3Q3YqodehAD3lidbWWW7QWKdsmttbpj/v7OBNwMzjBnXjFBcqqpvE5Fb87zWHHVpNeC5tkhWGjD3LE4pYgv411V1NrD5iKQc1K59HJib8l1Jj9+97Z5ULVJQpNO8GBEsAZsAWwCzgP1T710NLFbV24BrgItFZGU4HgcQSa6patkWV3//Sm00ZJ0SyqOBN4nIuTaXqgOMXm0J7GO/QzOYnzX7HcuN+Le6R3va+5vdWyZZbzuxA8My+ze/bv4Q+ICtX7VGlWgDPuBMAZ4HfK/BQa3tQUREqqr6ViNXG+1nSE7roh/nJ1v0KumD3nFvHznvcpyOAwvLRYgo9en3bSEijwd9hKqN2LYNiG2AtSKysUU+GRF5QFUX4voKVYCp9pajgFtU9YfApbgyzs2AK0TkkUGG/23hHwsmYzU1yNJiw0RENvTzI9g9fmNqo8x6MpWAc0Vkrar+jd3/UVmsE2AlMK/JJlYLGo6WCloxrE3+rsGfS8A29joceBPwGVX9GS5i+ScR2WDpfvohHveLsqrONHJSCjRh/YiMKfAhVb0QeHxAa4U/te+GS3FIQMwHjQS4H3ikzfvmBPcjGYFDUQm4R0TGbS9Se/ZLVPU64EUpYpVkeNA5zghWrUuJTU1VdwY+F8gWkhyj4VOAz4jI7/t48JrT4wF4FbA8GWSUxTZiyUBLBXCwqn7FBm1VVUVVx+yV2OepquoLgR8bSWmYbvP/pqqbANPtn6fiXF3/BXgWLnWwo51AfgNcFDyMZIAVjR8EbrRO338G7rSNdq6dkG7F9U+61t5zs6q+rklVZNefwTafvYGXBgtH1otVYgP4e/as9u4xojDMDsN3e+LcROMyzSJCFFSTJqmXPxiUbKEuB8SgFkSStgfeAfwOuE5VXy8iYSVpv7CbRdX6SUwSu5Y9gX83QjiINdj/zMOC07dkODYX2FqbNCCPYXSVEXMFv8cfHOy+lGz9+kWDeZDVHAQ4QlWn2BySzrd4UeBjdgCqkS+5KuGkIp8Nsiz9eGZ79Ph9S4FHk0FFrlR1SsbprKXAe4H/VdXDjFCN26umqtup6gdsML8Q2MHIWaMBJfZ/0yx6BU4T8hwR+bKIXCsiF4nIC4zw1AJx3aC1V7sYkTvCTvUPAecBXzCStxku/3yYfd2vnzopuy/vt80nj6oRH26/SEQW2/g6osBEYlCL9U0trEQAdrKxMuz3RQLiVUqlAg4GfqCqP1HVg/2mPsFDXRJE/xhACs+TrPeo6hyLAgxqY9qnSQp50Li70bgz8l8z8r/fCM1Zf43zmmh2f4/TZ+Vhp+HH+r6dPg8fHVLV44A35kyu/P16DJd6f3KivCMYp1OCOSRdfp6FIvLkIE9PH1XVK1V1ukWTZMA3eI2RjVeaEP0GVf2kvc4HbgHOoq5F+Uc7QZb9ohx8zrL9n49SVYD3isg9qjrF3l+2B/EF4Dq77k0y0F5NCQjduSLybBH5nIh8R0Q+aMTqarsv6+19s/roLVLjmTqZrBerceCcQGy/B6MDP49uazLx/d93GUAEpijX73UePrL1auBaVT3Nxmc/1pu9BkQAfFRuOvDRAR1APSncPycSs7DN2J2Fi+KNCsHyh6AbQ8Jrm3iCK+T4cw5kWGxvmwYc24k3WZDenIIroJma83P00auPi8jcPmsyt7eDai/Xt2hQeV7/QTYBngOcYYuIDFjwvQZ4GXAs8BacaPAT9jrZblQtWODep6oniMhGSzFo8NqoqscCZ9o9ehy41SZDxd5fCSoofmefYdOJDjYjeaUgEiiqOmYnhl2Av7HPtBR4jycZ9j1jIrIKeIPdj6n23m0nmkLz4X5VPQlXjpuHdqJqv/MiEbmJugncrBHpTBCmZBc3eaYSiIiZ5ML/JBDmTgP+Q1XP9CRrguRk3wFvuDXgNbYG9S29GaSIvUg/q3mhQQRmQZuxuYetTbURIFi1oN3KfQ3ui0+jXpgzUflb+xy1DoTtNVya/vBgTc6LXJWBnwNn25iv9TFItAsu/dkNf5HwkJEMcED91AbU2iz0MZYKvEZErhOR7+KEe7fY4jueEoBjpONSVX23qu5ikalpqjpLVU8DLguIyZi9mhE8f81b9Em7Vg2aTaoJI7fD6b28FcF/GREs27VX7X2JiCy205JftLcJxLvSY2pSLVp0Js4XJI/IiC/xPjv4t51sEowSHqau52imcTlkhO6H91KqAP+mqj66WepmvAfkZEoGERYvCj7Lfl+/9arbZ6zB8+vB8g7I/zEjqJmcD6xuUNTg945f4dJcWacJ/R5xtKrOaLVHBPrmnYCP5EyQw/H2Lota9du25eAgpd8tOVswEIIVVOBdBxwuIh/JSotlC2pigr1VOH2UNigdDcP0X8fpWa7GCcNvAv7DyFLFXpsDz7ZrK9nvKQeL4gkBaZuodm1LVX2lacYSVd1KVf8e+K1FBNfbtyxvpt2wn7Us+KcdcF4ePRMbe36vBg6we5LkdBK8BvhTcOKfHUQEZEQW6+XB821WQXjUiPUb9emNjXa6PtUW3V6uf2tg1wGTEz9mj6EuV+jHs/I/Y3dbjzTjsblERB5uI3Dfb4QIlsedXtj+zOVaBVdA9aegqCNrA9QdOlgzfMbmC/b+PCtA/Xx5v1kylPrYgsrP+aN7nAOrcRmmwd0cY7urBl1FmG6XYjfZl8LeYJtRIxYqgWB2ht3Mg+3kNx6QCP++s1T18CBaVLHf9XGcJxQTTMX5Z/FSXPTvVlyYcR4ufHyIfSavITsx1JvYKwk0KscFP3sbI4m9bhheK3BKAU4s3/TaOZ5eRjtKp+HFFr1s5pK9pW2wo6JxCefQmM3pM1X1CC9873IOzgnMBSWDjeI0e2b9iGKFBomlIHqfFW5rIXD3z2L2CI7NuxqtUzZ/PRm9LKd74vfG49sJ23GeWa/LWdhes7H9bRH5nwF44VVtHu7T431cBKxQVRmoTUMBevbVmrQJSf97uhS8FAweH7LdDvidqp6nqm9T1Xep6s+BTwbmbDtMIHrldRg+6rajLUQz7edXU5VUL1fV443wee1YzQbau3A6B3+N0wOC1Ys1g+IqEo8KBncep5UbgZ/a/aqMcLn3olR4P00Q9rXxOor9Mr34fSrwDesl1ilxkcDeIAv9mj/47UP/bBv8Mz88Y9NK/3uvb/O+LakLh0chuuqv8c4O7t2vgHXBGp81jgn2ImkgEdkEOCPjcdVMh7sA5ycn/bxXQeR1RkCwkm7XZ0+ck8nmOB5UASpOg7BdKnpVC7RYkvpaCshV+j2KSx28BTgX+AZOVB+GSbfvMZriH+orLFJVDUigj9aUguiU4ooILlDVV6nqNqq6iarupKrvw6U4q6nIz3YTnBRvt02rmuPGeY6Zw5ZsERgLIlijVO69oM37dg3GyShFCQg0WTVcwcuJfrHrYoHcl2w1MAq8U1X36oNtQy2lc5IMNusw9dWugnDnXg+iQ9x1YT3NdWlPVROKyN3AVTlUEyYBKd+hQVGaF7b/ix2y8xK2+0BIBXiHiDxuflyDuFe7GMnqBX8eSGsT0wwlWaYFm4jEx62Z6JdwlX1psnEj8FfAy4F7OxzQEvROqwQvUqm4XgiW2qL63tSgb2Y65wnfLsD/UjcVvQX4skWsJLW4zuyRzVetFc1rcjIW9dqq+4Gf+RNLQKBHqdw7aVTu3QAHjKDGpVH6H+B9ndyL0KCYbH3VfMRtS+BjE6m4TjVS3jXjeSG4ausH2gjcd7fDoY6QZvIhe7Uah37f/J+c5kvVAgjHhc8rcGyfjcuuVHN8bjWcBODTInJFn3VX6XG6d7DPdtvk+Y6+EiwjVSXvqJxXWtA+x87WOuUyXCPNSuo0XwPeIyJXisjFONPMbk6bY4HTdDkgMtCD0WjQL+l4IwvVDitJ/LWoDYbDg2idpvRj9BjB8u99J/VeWUnGE8wTrO9Z4UKSctveLOdJn/VpeHVwGm62oO9DhJ9DL1TVQwLPoXbYKjBoTTL8rDXgZFV9rhG90gQI+F44iYFmnB5cSvPiC0lFB6sjppl8pInwP206+geb41mnCT1ReUHqeXmZz+k2N2o5pgZLuC4ln+uTW3urPW/PLiOJfs9dF86BpF+Vg7Yo7Kmq/6Wqu/loVlbEirq/yo24XPazA7ISRnM0Nbmn9PGjTDMvqm7Eqr4s/HBcuusDXZTqJsHpo9qGAG3VY/RqJvBPOZ04vd5rFfCtIN/uP8exIxSpqQXl3qu823CDVEM5MMkcZUiQXj+ug8OFBFWpW+eU+k2AT6UqlOmxQe2UHFrk3Gu9IaVFBeH+IzgW72o3/rw9gojch0sxZV1N6An9c2wPq5gFUFVVX4kTtldyahofurX/s8lEdMAmvQf0+BnvxxXWTZxgWeXaJqp6hKqehbM6eAPwssAlPctNuYJLj2nAeCVFsMrAF1T1GFX9O+BTffz9XYnJg1PqCTj91ViTpredTI5SmxP39t0yciOuJWPlkgOR8WTqAhFZHmgBdMBu20XGPG8X0uSQsW0OEZii47AuSM4sIydZHyh8FOvZwKsmKHg/IKf7PL/RuEtVEB4+QmNTUyl96ZDkXJrDmiZB9HvfoHp8U4teaSpYkcdB+7TArb02IOcDv+/t1WOLnHtFZK3/WckEG/8qrhfRDRZ52RGnUTpNVY8yl3Q136hSBgN5LfUu7kmDG+QjQyfgdEsXW9RootU7EhCsLbp4MJ6Fv948ru7EaagGQWRm9qBlq4nIA8EJLI+mzuPA90Nn+0ArM4qpsHltonY74MSZoypwbzQvDwlO4+3uSdiDUHNKbX5eVbeaQBRrjwYNtTNpQN5m7ZuR+myMiGZyQYeRdk8afm57WZZpQgk0TocHnpb/3Kc9cqKpwYuBcwaYGgyxGfUuCN2O0wXhs0/6MKmuwrVlCb2jZgK/UtU3q+qW5huVRc59vX2WdtGWSsqWIfMIVuCsPtuiV1XqOqlBbI4zwlB0B1o2UdUTVfVS4PlNbAGy0F5dYm1xJDWGtggiNYzQYj2/DZnY3xbJGhHh2J/e4XqWp6+a71SwK/C+bqJYqSjR3hkTLE8EmpF/fw0H2vo4Kp51CU7eML+T7EFQTfgAcEkO1YQaHEjE9qYP53hY8xKf+yw1qANMDYZr6BzqGZ9ur3tuo4E/Ecf2efZDx4IQYsXIwn8Ct6vqt1X1q6p6xoCrDDfgKlna3cRyYHlQ6gMz94RuShcRLP//7w+a8mqqglD6OGi2Nq0XXUTW/g14cU55dz+OzkyLLqm3yNlhhHoQCvBEECVoJiI+bsQrCBvdk2m0L0DRlK9aktOm4qPs71bV3XuwbdiGbE1m/dhcS93rqdaiMktGrOvC3SKyogtPSP+sL84x0newfdb32Hiq5dS5w4+TU+0elgZkyZC+94cG+492+b339IVghe1dcBqd0GOqnPKTeDtwKrBFI/1In01NH+pwg5EBTagpHYrya7aAnpxq59PvzyVB+49NOk39quqBOCuLSg7WDP7kcjVwrT+dN2gYO33Eyr1XtRjfo6xLa4eQYEkL7cWM4P4lOYvztwU+1YVtgwQp4h1yaJGzEFf9VhR/saKZAkuXIuurcD1Hs+xN6Mf8rrb+vyHHdjhqQZtvicjFA3Br7ySK3alMwM/RNUEEq9aXRcTIwvaBwd+fcb3A/ho4ywaJ94z6Swan1dU5T6zNO+OEokausip93RrnCdbpZD+11aaUUeThnAYmkZKyIqiN0GK9pFHD2CA9tGlwXyLBqmOsTRQ2CdKrRXDALwW2DSd0aNsggcC91OXpux/VrTf5z9kgUlMbYfuQ+d3MRy+yFpGluL6rWVYThmawP8dFr/KsHr8N+FcfkMhwLB/Ro4P7fcCKvkSwbMILrlTeM77fAH8lIueKyKUi8iHgJFyEq0wLN9s+Do5VOU+orTpsi7MF8NYMBrD/2ZsGRLgTY9HX5mwsOg+42N+vFqfhUUqFLWjiSh6mTXfJgWBVU+a7laC9U60Az+hJnEa0E4uGpCC+av45f7zDdiC9Nqjt1/pyR4sehGoti3YZwa4LCyfwvT/N4V6pHaz3tDmcx+9Xm6/vEpEngoAEA+6d3KtJr9+fbg4IsvZMsHxTYUv3vcnIUxX4irmoT7XKwTERuR74oT2suzPYFB/POcqwdYdtcd6Kq1SoZBCC9SRuVpuB4//9tdSNRSUnvdGXROTJ4H6lhbyH5ZTK0VQboyxenqj8hfbmeFNy2MRKKfPdctDeKUmZ4uaBjTh9ZrO1R1Mn1yKgZM/9BcBrTABd6kJDlnVaaWEbbeBOFhkhpzUl6/mKre2LJ7CX/AYnCUgyriYMPeTyil59SkT+mFFqMC092bbHcXp7ek8q96C58sSqpqpvx1kMqC1g82zz8/YMmGnevRY6W5nB5H8454Vxyw6iV5tbQ+asIkR+0O7aRodSVdVpuNQlOU2uBCcUvLBB9IqggjDrVJimvGCyxJTUJiYtDCbD0uasntcluPD4WGpuz7CNdXfqFbK1DL10PFlfh6swbncCPbBgERb/Oc5U1UuAtUHnh0Zzd5PAgTrJ+P7e04Zg7WxrYy0nyUEez3RtcF9q3RSQ2XNerqq/wRk9VzPOJuRpyXAVzq09ySE9ujv19nrSpUnrnek5UO6hebOq6i44jc4Hglz/psBsEVmsqlNUtQqURGSjqu4NLLE/DzrctyLnRXLzNtGrqqr+raUjspo0mjIbbVUi/jJcyreaQ3rQE5gficjjDU4v/jPOaUVkBzwJV+LEjKWMI3qPURdQNjvR7ZvDs6paKP/eFgeLnXBSgdNtDGY9th7BVWC2Sg1sbmSwSATLbzC7A6eIyJlNolg+hbgN2abh/Nh8mMC9usXYLFk0McvISBXXH3E8Q9LgD7TzgqKUrtcaO2D+2giWjIitxWrg7eYkn+TQdm/v1DPspsJ7cU8EK1iEZuGsF47GpcLSC/37VfU6EfFVhVVVPRaXcjo/YHuVAd6gVTkvktPauKOXgHfnlC7ZttWiYNHG9+Y8wR4Gvt1EdxJ6PSUZE1TBaXlOwulNsvKaeorIiMiG4KDztOhFTgRLbFFZFWgyNd1fTUSWAd9R1ZuB3+OM/DRDA8yFwYJda0JOZuKMkoumEfJR3A+o6gXA0ibXAU5yMD3DU39YfLGmzXuPJZ9o+GLgSJu7Wafaxv1c7YEoqO25V9ietu0kr5j2hOaDInJXhqlBmhgNdxr19M9khfXi7CmCFUYOXmz/Nh5YC/iB+1LgUlX9hg3oI4BTLNpwQ0bagDU5D8SpLewPqqr6CuBZGZ/iwzD9M8LVFopVWwSPzFHcXgJ+ICIPNJlgeTUz9uPpAZzQ/Ekb38U5/jmPs90zjl4AzLdoY9JsQTSyPCYiN6jqOcAHMx7/d7a4L6HAffMCbmK+1+i2wKdF5E0NfARDDV45wzTcU1YEvg+miFSapF/n5ERe7xKRR4eNbQRpwmWqehV1M+oykw9+Lfi5iHw3I7f2fvvgPUAD/Xe3D2v/wP283OSkdby9aCIA0wwaQq7L8JTcaQTLO6i/K4fqt7DPWthYVFPlwW+y55pHU88Ep5P5zxZVU7XUKSPryXc/sC7j/prpFH0z7Ez31S/9wIIOGtmqqvrihOsy/Iz+d9zUwXv36TI1kCU8afpHVf2WiFzX5AAyOxivpQzv79w2mY9tqbfIKWWUqvMRrOtsvpb63LWjH3O20xTxhUawZBKnBu8B3ul1t1mmBm2c1qw91V49jrMFvi1gOC+73USPCjxaWg0IDQhXCadbuS8jgrUKeDRHgrVpOkoUMPKjgRODptNZY5v0KTNo2bMr8Oqcolf+BHOZiNzZQsirFqnJq9x7nq/myil8TROBZQXXP2xKhq7L6fL8Tk/lYxkv3GuCw12tTQUmQ+Dn9TlVfb7vU+h1sTlFdv29u6FFi5yqkauZGZtW+t8z1xdc5aDn6ce6CK758zKcRnAypQnDwqH3BG7t1ZxaVO0V3OOkyznQ8KCZdFg56Ns1dHJCTlLl2d7TaNUgBe7Bz33MXuQpck9dp289897gNJrHQrhZAxG+/7+34lK51ZyqfGrA1zoYX9vnSLAWFHix2q+NAH4Q5EW7uCeSsjHRjEwDfy0iS1sIZquBQScF70VZtQPam32fwuD0LdRTxFkS2LUdHJ736qA/7KAaxd87rIbEgafSo8DlGZuOkmGU8Rsi8usCHFz3bhNAarWuXd9oDiRdkJdN7RTSC+Y3MUjsd6jPRz7W5ZiG28z3DrOGmSVbAA/EhXlrObbh2JTA4yMo754OvCantgi+Lc5vReSKFlqeJGi9tFVOz3ZBQRcpgINyIJ2P4rQH3cy1WRlteH5D/34HLXK2CQhWkaMD/po+am19wmjGFOpWGEmGafMFwANtzFCz9ubSoKJ8yZAbEvtqwktztJsYpOb2FlwBR1IA8nhMj0R+PfWWSNqr18VWLQy4am1OzgszvlHLc3xI02mc/jsF1wswT5foTVOVhP75n0A9vZDk1Ranww1udmBsKxmehp/IyCi3FzGsBAQhy811eQfl+T4K7tu9/F2KLAyyG8A9wB87SA/ujKsg1II3Dveb0K7Ah30Ui7r/3vZkr0u8S0TGQ0PgFv0xs8YD5N86bcL32e7rH3B2I8kk6F6hgRHrKVY0lGcKt9cU+1NzAHiw0TpY7iI0fahtzp55aoOFSlN/9pN/XkYbk//dy3LcCKfZaXKjXxBVdSbwqpz0TeFmVgr8o0Jy8pqgWinLz+fF9HOBS1KWAxSk3Dssw13sfYg66A03YZLQbsEJIraz6D26PKHyfBHZ0MI2IO3/9iycmeegybF3of65iKxtkXrwn+HQYDyOwVCkCt+lqj+2ThkY6cqjCvKuNsLhMvkVpSzxaVTTrA36sFMdYDXhclX9ra3Vw15N6D//x0XkmibVp1kL3DelXoghXY6zO0XkyUbXUe6CtMxJ/VAJJvNc4GbqDuDh927osV3ARLAs5wUwCZs6q+rJORksNiIKWwWb3rh5m70qR/decDn4J420VNsM5oNzcHAHuNH6YlHAfme7UNc2ZVmef0O73+m7P9hf/zVV/DLI1MMy4AttUleS0l8NQ/rF378pwGdV9a8DgW4pwzUmSTUzpkVni50zXl/8876+QMUo/ZjnPzKClTD85Opy4Iw2a36WwYcZwA49rgPN2kR1xYLntFjMPi0iF6rqITgtSDXIFy8L3NWzimA9kDPBKgVGq5sD7yzAAq5BT7BwsfunQNxeyiEHvwg4v0VbnPCUsWVQaJE1xs00d9AeLb7CdL6IPNxhYcgeQfooy8X3Tk+gmlhXJHbKqKjqW4GXW5SolEFK94wOqpLSBq3Dom/xhTK+T+EFqrpbhjYT/rBWaaY9CTauHW3jyjKy5ufAVqp6zIC9wfx42wjc7s2AB6SzvBJXULDrkFYT+vXpMeDUIDqnBSCve+BasHVzX9tqc8sdhM8qFuY9oMVA/oCqPs9OKhos9gD3i8ijGbTISVs15BWReerEbtGrk3C6oVrOJ490u5xxszx4dU6T1Y+T74rIujYbYVjuvXPGqVY/ll9nr6xwEq5NRtLBCW+/DFPingA+aaFxVdVqqwo9Vf0AcEYGBpj+kHAX8P1WwtlA4D6Gc0AfJoIVyjA+r6o/p/cGtUyw7+uyNp/xyIwja+G6/zF7ZYGlwCHAhn7vdUE14WOqejnw/wrq19Zp6v7dZsdTJLubvbscp2Gl6l0TjWDNoN4INWkwiY6yFw0263mpTZKMqpvSacysFr1S6r6+PvD7KMKivG2Q2z8cOCyHhdmTzceBH7VJ44TI2qm6UcuEQT5HDe7L3A6q7TSHFjkEAve7fYuclMBlCi4q+izgLUYWa0HXh0EeINYDbzXtVSen4+2oVzYOU0TAR3xnAZ/CmUBn3eT5QeBBH2Fucig6JOfCkLQueFBr2RIReSSDasJfG8GSIU0N/o+I/LBA5KqZBKpTrG5VVFfuwoBrWosoTC3YHKSJTiPLKM1jdsKemsPELgFlmwxHAi9MddzOGzOCP78sJ+d2P1Z+ICL3dTHZ9i1AFZ9kYLz3kIgsaVdZE1QQ7pODO/oMnI5CGjzXzXBavx0D8Xgpg+hVGfiQiPyxgzHl17bd2vTopOCCdwU+EBxek4zbJFWDVltPqxotSPpVBjx3PYG7O1V4MpCiF1X9gzWQ3q4AWZFuSei9wPvS44X82otJ0GFl/x4E7oJL2T7o1+NuCVa6ykbbhGRJtWrQnLyDHsOV1U8lH7flkk2G99nfKwWo+vDPcgcbXNNw6cGsU6l+bKwBvtJF9Iocy72zJp63t1usg//bje6rX/rxOTejvW9MLaOuBeM2z34gImd3SNhDB/dkiDarVpHzrPWTf0ml0dPkfzrDVUAwESxsdi/6mCYsicgqVf0F8OYhsWvQ4PWOHN3aWx1St6Jxhq6TQ8ZSO2Q0vKakwx/SS+RAcFqoOzN00vWfb13Q3V1zEKBusOq8lxUsegX1cv4TbXOpZryx+HFwsYjcbZWW7cZGzVJRe48AwYK6K3DSwca6Oy4dV8t4E/Ou0t4DrxK8qgFhGbSgvWrk6nzgLa2KJWgdFa0S0S2pW9Tm/3cKzE9lkt+LW7PYb2x8/yQDLzn6rIv8loj81qwMqgV7djtRL/7qda2mk8hTs81w3x79IRaKyMM5mIjlTbDGcYLoTXM2Fm2ErVR1KvCinD6XH3PndTKmAsHolkErkGEuU+7k3szr4nsOzqlrgQSWJF536F9ZNPStBYeXc4A3eQ+aDtcav8gfkTppR3RW5LAGuK3J4VmCiPO0SX4/SrgKwrkZzEPvjXctzkQ3KXjrHC9qvwU4zVKD1QKut4cGPpDSY6Nz6YpgBVU2m1L3MZEe2ihkYcr4tH6EIrKepwvds8RGXBrudQU7uUlghHoQ8LwcPp8fwFcBV7doi9Poc29n93Uy9eLqR/+0I0Z0k/eby6dE5J1mJNlRyXewtpXJVhw+maKsy2jfg3CP1LyfbPDz815g5aAJVqo34ZUF77EYZpPeJiJrvS9kAT/rAT2uP+sCCVSt2whWGD7rtbnuopyEa+AqsbI82UvQKucHQW+4pGAEayrwLepRySSHz3CmpQWli+85GJcKqk7SSIO/pgeB+1uN3VQabOcR3eCvA14oIp/0vT+7EBeHlUMzh9RTKO/7f49Z+LTaNOeMyL2YJyLrM/J08tWE/1fwg4GXCHxKRG4omCVDOoq9V4+FDfdhxQ3N1p5yB4vQbjhBay8GXHfm6MyaVw+qTYCjKXYa6sicJpzgHP9/34VWxoeVjx7ypq2d4v5Oxm7QpHjPEYrA+Gd/N/AKax8yBlS63Nh89Gs/O3BUUxXQEXTcIqdR2qfWY2+3YcXcQQrcm9zb3+CiiDsVcPz6IojLcN0UCpfKDKLYCb23yFngq2ibEaxOIlh7dSkC1WDSLc0xUrOiAKFjCuyfk9fvPs+aeyZdamX2HBHysDBIBbRr8bI9w2sxMJGxuwfwS1V9lTUapomTfLt7vUdG9huTEfM7MHDdc8QqCLM4/Pl14WBc78lqkQ9CgWynqAfjmfTug7eg3fclHdykw3v84KuopwhrORCs1QUQz1FwMXXW0at7aNMWp0mLnGlBynXY3IvpcdJ2evjZLIcKQnIWFZdsXfpfVf1qENHr9gR6cORJPWvf7urA/mLnSVw8oIHz9/wMKwhVVTcBvmEEiww85nrdX16iqtMDv76i9nHdocfvndfzRhvkSw/v0R9iEXWheR5YFdfDQi1GApwjImu6iF6F3l0zR+Re3dnBYi1BewdGtPrNW0ScCvy3bTptI1kBaRfqfS1j9Kq7zWU99UIMbbKnzMHJJaqT/P4+Rna9b30q6kO44pZqQQ+cErQ2e3ZBgw5JEMUudXlI9TKkpT0RLL9Iqeq2PQjcfWTiDl+pk1N4cE1cCwt16n0IuKBLQhASic0mcQWhn4sVuvPT2W+Ex5XXnGwE/gHngwWQdHha3nYE0s6DSv2soHnVnKbGZm2S34ultrYN9KDjReLWvPrjQ2CM6w/Vryz4czygBwmU4IroFrR77kmbf98fVx6vExBB5lmNNRnEv8MenfAn2ItE5AFbKLqt9totlWpkEkZjBFhCva+VtmnAXqLuPjyqERih7jv3auDfLfLeaXX0jBjB6klberOIbGiiE/R/f9Ykv7ehk/eTg6wgDFKDZeDrQdRKhkCG8nxV3dTIoRSwgvDYHjN0D7Vbqzv5obMDYal0YbQJ9TYKtZwG/nKLCMiQkxSZBKnBdcDXumyLEz7LUSn3vlNE1nW4WG8d3BcZ8UiWbwD+CVU9LuiP12o+7YFrSl2LBIu+6QQt/Vqie+/EYcVtGVynTw1+DDjK9rVkSPpk7kG91V5hxoJl16ZQj7R2m6G7VUTG263VyQAMuMAJzBfkFIEJCdaGSbDxrsM1rh7WE28J+KmI3BksFN2emPdNOYhP1kX7jg7mZRK0yNk6ejg9TRMxFfhsIHFodV+OmuQprEFGJW5stLYHpHYn6pVZk9X+wl/7LQMWtid2YDgSOC1YU4dl/S/j2rIVhmAFxuf70X0UW1PWHKVeRO4aLOK9DLr7gEdyvo8bGG4dlt843w38kuHrlxY6k5/TLdlO+ZTMnuQES7oo95ZU8UkkCPWFrmqL+QuMyLciqofG6F9P8/nJ4CCgLUrft0nN2clYQbgxmLMDM802QvBVnNHyMI1ZCaoJpUBrVRjF7rYQo5zqPVnrimAFVTZTqFcpdcvu7hWRjW1cfsmgZc2qIdUx+bTFIhH5PrB4CDdTfw1/Aq5rZcbWQRntLpN4M9RA4N4JwdKUL1jsn/fMQ8n7jZhrg7WtarYfsyPB6unw/AB1fau2sA8pT+L0qx9ny2nTKoX+pAY/Ahw3JKnBRpHlo4D9ggNzUcbyAT1e05PUI5fabQQrLI3vtYz5zrwE5t4PxwwIVwzpJuQ/75d4uqeXDGFU5stdtMVp9P0HMRpeT2uo93brJG26Tw5jomanvXYvzTmF9SxgZzsoJg3G1Kwe3JsjeCo78Xib9+w7IuR/obXI6XsgIUgNHo5LDVaHsGBLjBRuApxUwKKzbm1uah0cMjomWDPpXuMhQSsLCqAVeGAIJ7qPaMynbmuwYMgqIn165kac47b00Icq7fU08uXeKZfsrCMwflyWOnj5hVVzEtZuGRjTShMTzE1y0K/VJsE4nW9jsNSCVOwzItG8+YNYly2dJpZF+pqN1WE9YHqN0kuKMgeCisbdg3VNu3jui615NZ3mExvhsMAwrNQlsVmYM7GRoJSSIbQ1KAM/FJHHgolcHTJxYwJ8M6gqqva4GY1SufcTbVKpPuS+U8ZVWp6IzMdVB5eazO2ZOFuXPai7TOdVWHEE8Ksm92ef1Htjhwe6imA1I/9VIwWjUt161wCrBquq+hGcUWdliDtY+DFwmKruKiL39SAX6XsPQmCrlEtC0sEaOB4GPDppYF1ucUOO6nERfpS6y2/eGLbUmn/QDwL/GQyGFXZftx2CqjF/DUuAn/YqbgzctvPqZ1bL+PfM6+A6/f/tagtEVmPBk/6vi8g3O1jE9saZf/4b3TeK7xdaVQnumQOJ3ghcgkuVlIeQfEiqeqoZ+Z9FvX+t5OS5pz1Y3nRrH1MLMguDMBQ9GOfYXitgK5xe+oduY4fl+zJqit1OF7aDjdXL7T6fCryxCdny69cm9vd7Oh3fjVibD5/N7nGjWAAs78HzaBB4aEgFz18VkRXBqWUN9XRnbUiu4TsWgSt1q08Iyutnkk+LHH8NWbzG7Dnf1MUmtzv1hupZpt7mqWqiqmP2tdFLRGShiJxuJKuScTT7KSNRb2objKdaDg74fnF+AngT8JsghTqMFcGL2gjc9zBSnUeLnFKbNHareVjq4uUJ8n39HNuBoegY8E1g00liw+Ln3V8XQLITrqEl4D4RuYnmLco0mK//DXwe+EWnVf3lBsK6mqpuEyxC3Ya17/ZpoR50N/1Ou6waogiWX8SWAd8JIz/mFLwC15y2yD4o4TWcO4HSXE8edgoacUrGk/BLOBPBch9JrTb5XQL8oQsCfWiGC5V/pmtsMaqpKq1C/CYsL4nIr1X1Z8Df2wJVzvAZbgtMA9am9GvTA/uZLNOrS0TkMVX9MPBXOWnAJnoNSy0y3YpgHZbTZ1uFayGzvoWmplXj6aTL+bDeRzL6mO7yqcHTcKnB6iRpbh82f97S5kGeDgMAz7Gvr1XVOba3aup+h11hXiMiV6YL6nrVYO0K7NjjB/9LgR7so0NEsCoWzThHRB4KQsWeqN4zBNfiyd8F4TVM4OfNDhpxJlk7z4vIkjyqYGnf3uGoDDU9/p606j/XML1rROsiI1hJxifUrXDGo2kx6oygOjrJMGV+h20qt6nqWcAnh2gDDe131jXR0Eyk9L0fa85dnaSvC3uD61WD+1M3FJ0Mmj2ClOAOwPOAn9kzyzOK69uMTaHeLkebzN03iciVFllUoNopOSw3WZz2CXKV3VYQ3lKgBeERnGfF1IKfFkPd0jdtY6ql7uvighOs0Ijwv/qUIs663NuPkZXAIybOz+p+t5y0QQRmGvXejJLhXLpPRNZ2cfJUI1qLcxqPU1LkxUdFD8JFtrJaDyQo6ff95L4EvM7G9zBspP5539Ro3AUCd8l4bIZYZPM1ySqy268MTWAoOgX4FpMnNdjIF/GvjWBpTgL3qkWx90lpxNIdBzxxXwJcaXtypduoW7lF5KCbKhu/uT4O3F8ga4THcaHcqUPiDPx5EVmlqmURSWtXlhScYPmxcpGI3NGnSpF9c9pI7heRxwsQxm4kztyXui4ty7Fwd4qodEosNs9pPVhHveon/NxHpIT7md8/EVljaaCLhsRCxj/L69u8b3Pq/mJZY54necHaOTQRHvvs/4pLXY1Td21nEkWxBDhBVacPyj+swzV0x5QPXqt19JGJWM4kTTaY/XvcmJbRQYfpDDfKx2yhpeC2DCUTj/7QTjPVBteysOCl3gmuUuoLfdj8vUHknJzGzc0FvNehS/aUDEXE2kWVYyPsmHP0Op1e3TeHg1OVemW1T/v/DNcCq1TwFlgapOmXtBmbO+JsOrIk/1IQa6CJpgbn4Kpusyb+WXvU7QUcklOwIC1wbxUl9FmkA4E5RgTLPROsoEVOQvdGcWGOfm2BTv4bcNU7RZ54PsrzBRF53E4zjT7rCiOMRbwWv9n/Hri5R2PRcMHx5d6zcyI6cwscLZyTk0D1ni7HnqQOa5qDM/7GlC6sRN2ANMn4szzQQGj9cYtWyBCkBx+mnp2otZCWZGnLEbaZmj9sBCswFJ0KnIszyJ3M/mGePL44p3Xd39cjgoNNrc34KgOftkPReD+M7zannkdPejShK8rJ/8kCNJ1uR67GcNqG76W0V8E8VK8LWlRQqwY/cL9j5Cjpw8/aDddJIMtyb39Sv63Alhh75aCrWw/c3uUGVjVR6F9nvCb4z7c2SBX58bOdEfes9WsPGUEJtWklEbkZOC8gCUXG0uAaWjXPzWPePIzLngxbBCuxg+ipwPFGtieLsL0V3/jbHs2n+xXMuBNXtZ000ezVgvlYBf4OuERVX6yqpcD2pSuCFaYgZvS4CN1eFAYe5OIfGYKJd6aIbHQH7adHrzxhsWu5r4DX4ntkXQ9c3Meu6YfkVO69smin4UCcmWTcQ89f/3LbYDu6J0FxwOG4qjLNuKUPfsNNFSrsjasuzMOlf20QnQ0PTp/ARbekoIT+KQ2oiIynrqGZtKSW0dzx9+sO4NEmn42Cpwb3xTVzrg2pAW0vh+dDgEN9y6UMK7S97dEvReR5wEsbtCfzgvdy4HsG8ELgc93+znKDnONh9u+9tMi5qwgbU/Dgqi1OXUXRXt0I/KxDYjK/wJPmq7ZglCcoMk376WRdQXgvsMY3CVbVItk0bE3dwynLzfUOEal0Urjg0x42Fj4YhOJLGY/HO1LCVnBR0SSHyr1706Q4iGI9pKpfxFUWFjGCoa3S5inyf1gQCc6SKHhH9bKqjlMsa5V2qcH/xKUG82rmrBnr5fxa8Hzb+/JKzZZF5BJV/SRwdpAp8VriXwA/xWn7NgNeD6wOxrr2WkV4QA8VhN476K4Cnfwl0D8Umc1/0javTjyjbi1YBKsWkJJfNhDo90Q8g0ac5BD5mJdXn6wO2zvMzCGCdVvqENZs0Upsw6mo6ruAV+VgjCstDntzciDt0Nwb0GtevwO8zT5f0byxktThrtm425J6Y/asozB/NpKzkeGqGjyV/A1F84qYPd/84Go5BWCqFoS52sbNFPvvPwLvFpFbU992hUkeujKWLTeosjkk1QW7U4J1HyaCLNgG9XCBfa8uE5Ff+nBxBwv1PYFQsAg+KV6j8z2zNZiQsWjg9bQZdTPIrK9xtarOCPRYWZ8kH2kQAQzT92MZRmD877jb/JtKDSJ66jvU+zVEVd8NfC2HdimhF1sjUf7eOW1ed7dY6BNLH54G/Lyg3nYV6q1Eak26LhxAtunXcHw+oqrbBpkXMo7IPNrpnhekBvfBFTlUAh1QHr0b1wFb5PDMjgB2FJFlWRbFBfqpJBjf/tktAl5qTvPloCBFbL6O95QiTLWR2K1HsnBjsGDUChTavr+gIXeAs7okEStTTZ+LsPiuYGJtcZpFarIu9/YHircDJ2ccrtdgwXsWsLTJPDo2hxY548C1RvoqLRau6fbZT8WJQsOQex5tU5aktRcZR1i8vcHjAcHSBiTLpxx+gavCfV4Bo1irO+hBuF/Qs62cMcH5rxyqMb1m6nbgb4CN7YhCkBosA982Qlpp0kg6GeD1+MzDXJxr/C97MBafaPPnbXEtoy7Isq9q8Hwq9kxeS72J88eNXI01IlO9EMFyamObTe8piFvapRHIr/qlSKWvTxlyAr/vMOoTlkqvDAiWFOA6vi8iK/vUezIUI2+Z0zVuSb1cOo+x2qooY3/yqcR9qaoemerLqLiw+ixcZO1Y6vYulcDAL2uBu9qmt9rr6Gxx3IVso6JhZH9Jm8i+1zF9xjYdLUiE2s/xO4F1TaqnNLBoIKcU5owc71FFRDZ2uP756NUp9pzHGxBpCf5tkGNAgLOsX+jDdqBt9vu0z/PGE7xXGsHKUns1zVKC2wBvBD5AvSjmt/aeSj+0dmmChS2W07sU3CUFN3p7uIBNU9cBn7CIn3aYMxZzv73PNlotQPRqXR/b4qTLvSWnk7zm1IeyDNxs6aKnFutUe4d9MyQI/ndMo24e28m9C9OXmpOZ4EU+ms7T9VfbZNzXEuBu7y/YjGAFPUevUNUfA/9YkCiWvwafnWhUwFJLGbhKTvpEcqqevrHL1OABwOlBajC9NyyyiNzbgF0GMIf8+L8C+JGt3Vcb2dE2a0G/PosvgvgrVZ0pIisGmSYMfnYJ+F8LUOwE7Jxq6LzG77X9zocShHm7Eb+Fmod7C0awnvLDybFCo9ngPr+HdjL+8z9QIHH7L0Vkvp3Aa318ZvvnOJYkh5dPB9zZYO75P+9A9sL/UGNTafOqBafvJHhJxo7jjwKXNtgQ9snJo2lBl8/sM7i0ohRgLZVW1cs59sfMY87SoD9sEnR96KRqsAR8FVcNnJ4r/mdfLSKnA3/qwLqjZnNTezjQfUJE1IjHnwLSqC1MZnUAacLjM/DJ889rZ+BE4Gj7cy24v1MH8RnSP7BXB/eVBTR685/jUYrhheXJ6GPA5yfAkhdRjKq2ceDL/VpUUw1jDy14W6BBoZHOxd/bPXFagayjQn4jKLd5JQUg/QpcISL3BYcXfy+PyYkAzO9QG1K1zzwfOL8gUgsvBL63jf5qhkVbJrMLuQSRFw3K+e/uYG/xRUxvx9kTNIpO+r+/QlWvAF7WothMg89Q6oKM+0DDL0TkKtOCYSSxUbWvH38ftM8jHfz8anDg6mR//qsM04NbBOm/SspodEc7xPZ1DCepG7lfj7/gfpwQsoh4rCAEy5/wvyQi99qkqw0hwaoGFZDXTaQtThNslup0PgrwXlEL2vQgZAgcv/PcAAX4Weq+1Wxx3TOH/n00qyBsvg+oAJ+1A2uS45r1VFVrCxIRSku2mqTjSgPbj9NxUhgfdV7eThqTSg1+tkWK2t/LrSzKMr2DveRPRsbXdkCy/PN8DPgwz2wNtrxB5bQn+a8E/rXNHqqBMWe5g7ErgV3DlOBwPUiD0dtwWtErAj2plzVsRV2P1T+CFYR5t6D7Mmb/MO7y5p5FcdINdEvrcFVFFGCxWgqcPUHN0v3BCUhzTBt8s89RpjCVM4PRQdiYvJFTvwYRrFEinb0cXhYBP/cVrYH2YltcSiDr+/dYN90Xgq4Ny4Ev5uzurkEP1BVtrmF2kEqWSdg/D+ByEflYQOD9vre2w+rBL+JSg+0i0Nqmos5Hmq4GXiQibwDe28E48RGbc0Vkvu3VFftsD7eJnv8tThfYbP74+XcNTjv2b7ZPNRu/ntSM29g5ctAZi8DhYB7wWlzWjcCG5JogSFTrZwQrCTa2mUHosRssLOji769jVUG0V18WkVU9Rq9qwb1+NCfC6KNXt+EqIPsZvfLP6sBJvFi3a0fzYPhvKeuLAyLBanuAOSvVMN3fq5kMIPzfYbuebttb+SjWeTgvr1JOJMt/3ntFZEOb6MKxQ9gHkC7tW15jBQjvMGIA9che0qxllK3z78Q1OO6kcEHavMePhT+KyHr78yXAhiZRLA163q4GvpJyIvef8eYW63ItIFHNyNXtwEtE5DwR+TzwGuCJFnO1bJ9pCvCGrFrlmAXDSuCTdm0/xpm9Hi8iH++1WrDVppY2Maz2sCneUPAJtqoApc7zgW81aejcsX+HEbQHcyYDXxaRJ/tc5ZSO1EzGxbpdv7on0v3U7OQ1lWxb5Axb9CqxBf77KVIqQYRlSob6tbDFULWbHnm22SVGFE8vwLi8N9iIm/UgPGgSk/9QZ/YPOAsXaaevCzSls4AzGow9DTRL1UCw3ume+wZVPVpVNwfeRb36v1nq/ErgrSKyLGUZ4p/hFS2eYdIi6OIJ1u/MbHq6pfyuMQIaelz5e/AErprvnTh915hPE2bwPCvBAebNwD+JyI2+0rffv6wc3OAjJ+CavLDgm2IRrBo+ZifBUq8Vd4Fw905c2bnm5Inz331qi9PoZDZnRCM1zSoIFdg+Eqy269CZLfyI9u+y/Ve/5srcIArSzZz3i/0PcD3QnpuDbYMEAuhnrO1GIGomLZk9AnM2tCAppTI3TVNSdri/FTghuIfaIlLV7hDgo0+zLHK1CiftqTUhv+uBt4vIBeFza/C+W3HVq9MD0tSJ4WnoXYiPqlkT692Cz+V/1l3A60XkL+m9LQej0e8Fv1sHYZCeNCiNly5POAtpn6MfVYLl897XABf3Gr1qcHq5LYf77Sf+9yx61bfO9YEOcGpOVgRFwF9aLF6H4vyoiubwTUEapv9YRC5oYfa4N0+vNCQjacK8XjQdPr1p13Jmjv5SUDeQbiZw3902+8k+Z0NCJEZcmqZ/7QBaEpENQV/M0M7kSeBc4Dhck+zn4poLS4txGhrQKs7Xbe+URYqkIksX2txIGmmkjSR7Q9z5gUA9/Hm1NinUGnCSqn5RVfc2U+LzgM0D8bva9X9IRP6iqmOqWvaVjHl0f1HVkiecg9KOl+0GT6N7l+OwOe6GPjl5M8BWD3lNyqpFr8YnEr1K4Z4cGiEndh8v6KOxaBqjUO7daIxUaFxt5sPrB2YcgWFIUoMlYDEuRdJoo6uZ99AcstftPAnc1OtBKGih81vg17h2LFkRbL+JP0zdfqcZAZsdbLLJCOn9VtnYaxbdU2DcnuGRqXv2GPAPInIZz2wofBrwH7YmlII9hJTDey3VT68Z7rXPkDQwiU07zF9hZPC/7Xceg6sebNZVI+3w/i/AWy0KVk4RsBJwHfALm5OVvAvisuAr5WBj67XKZt4QbIgP5+Cr5BfDi0Tk8j4RUD8gl6ROBpLRZvZda87ZbzLticTO1HsQMkLprWXU0w21BhVM+4yoL1i7eaDAe0Rkddq01/9dVXegHp1PMtSE3U/dFFgnWP30YVzp/iYZz/cFwMoGaSUapF+rI0SwABaJyLp0BWEQjfci7n/BRaA1sHf4nohcpqpjQbRKLE11hqq+2J53JZWS3GDvnx5Yu7SrSDzE5kEnROMjKRL2G1U9H/g/nM4uJHXpw57aoWKL1DwI/3xj0BpK+9HrrxeZjd1nzbLKbo/gxnQ7ee8eAlHyQxm3VQjDwP/Rx/sTVpw9ljEJeJSJW0y0S0fsPqIVhPeIyKPhAhNoXELj1VhBWK9oSoB/FpFfNokM+3u1i53AKxkL3BfbhjjRqqdERG4FfphDReFcbx3R4jpnjyi5vy1tBOpTcKr6Vpws5DpcoYIG7x03DWsC1ESkaimqqrdNAn6eIq3X4gTZx1pU6URcCq7UQaTt0U7XDrNtSCx1VjLh+WLgfcHPq6bSpQ/aXiQ4N3RtEVWb1ozYZEGu/JzKMnJWDjQK3fR+04BBzy8wwfKfaU3GXd59p/Ufi8iNXbbE6aakf6sMTrT+pPJ/IrK4j9fS6LqOCBYWGYETcWhiSJOu8tvhXIYjwapXXo3htBzntoim+nt1VIMTdRaYF3gDVvvgQu1L37fKsBqyVYscT/4nc3S12kDkLanMTdpQdDfgczh9VDqyJ0a6l7epWnsoaN/yLRE5pcF7rlLVq4Bv4yKb4WerBB1WPtXp/pyOVKqqJ/i/V9UbbC6V7PN9GfgNLvq+Ca4Q52RcijAdafXr2otVdWsRecQifNVUinLMSND4ACNYBwILReTJLEhdknKJpofU29IhmCjrJ3qa7MHFeTXw0UG405p56oMZ68jOHeAm7wf54SNKJOa1IAi7BYt1NBN15OoTInKWLdK1DvtaZo2+eAMGtg33AF/KyHw0aVclZ9iS7rW7DJkHljTpunBTqlOA2Nev2nx9MhU19ZH/zYDZRq6kSYGD7+t4MXCqqooJwpMgwlQWkfOBDwVrtO8l6NtXnS4iSzvV/jYQwGvgy7Y0GBPPFZEzzN5guYjcKyLXich7gDfiWghpcCDyac6dgG97k1PfC9HI1VRck+tdgkNFX1vlWLrzOuClWR0KQnPHXkrqH/BsO48qgC7wuEWxsoi0+Y3gHBG5fwItcZrpMUoZpmb95PiViPzJn9Lof6fzmqpOZ7QqCLXNRhYSrLEWRn+MSLVgYvP4n0Xk0zYWKy20HNVUCksyNjfup3WNBpv3ogH3KdQg0tKuB+FO9qpNRo0VLjW2LFXB5yNM4frr18W34Hr2jducTZrsDSf7PSFIx5UtRVfGRSrVDhIVL1C39JZPJ1btvefg0pVh1d9VFkX7XsoXrpfIqY/y7Gfz8C0iMldVpxjZk4D0jYnIhRY1S4LsRxUXpf8VLhp/tqq+TFV3U9WZqnqSkcnXBVwk6We1oF3DTTj92quyGkyJqm45ARHofTYoSgWfLI/a4pzVpvmwDaJkgHqlezMgWP7zf32Am1Sov9o5h2bG5FxB+EQbt+/9R8x4Nb0hednCQuAkEfl2pydyVd0kiLAkgenioCvMKtQrfbVPvdQSEVkTRLF0wGvmQzgpQiuCdWAP5tTDQLAUl4H4dVCBrgFRuS/QNvn01v7A19ochLyG7o2qeorpr/zLk6svAYcYIbm7GUHy0SUjYJfbz/4L8EIROVFE/l1E1vkoUbdCcPssJTv8vtLWod+KyNU2/zZ6PVOK9CVG+h6wz3QB8CzgYBF5qYicYARsCvBdmye/xDnd14AXDmCv8VHGr+C8w27Mak1NcC0kdu7RouGmQu9e9X6ET+AaYmZVwvspc8yVAeqV7h5wmNN/7huBKydyEuqQYO2B0xyMmsD9YRqXe2vKw2kUiZVPLVyIa2XxRzvpVzscU7MswkIHhon9fKZL+lFB2MR89Hs4b6pBCd7DzgKrmuhUkpS+bTKRfx95ORpXRdko+LAo0FBp4FV3XYdrctkO4D9V1bep6otU9X0WeXqPveeJTqwMgnX5CuD5IvI7iyqVek2zGWGqGOk7Eae3Avitj2q1OAioiKzGVdF+TET+SUT+YibAYu9bLiI/wVmPfMG+fZ19fYWqbhb0SewLDwiI5t+KyBezyrqVcVUJ3baR8O+7fYgmzroBLwb+5DIXOK8PpqJt23AMmGB5MfG3Aw+vQZ5UDxzRSM391hYlrYEYRYJVCwpEwKU+PmtpBx/qr3SxPs2muYfPoEv41/ZzzgTNajeYbcMvBnxNd7YovKhOULvLkPQfbLa+3hVEryr2fC4wj8BPAp8ILBbSTvClQIj+Sns1svfZHthMVZ9sNd5sXDwKvEFE1vhUYy9RxYA8/SPOuukFRoLC4qpOdVw+leiLlWphhbTduyeBj6vqodZQ2l//AUZWk35HRy3aKFnaNOzfpduwF3E/QbErCNOL7bKMoldfMPfeQT/EZcAjA7r/fpObFxiLDprt7zGCURq8U3aYZve961R1J+q9GZNJHq3y6fWynX5PBY4WkQvtRN5NY3FJ9bXMWiM0d0ApdR81uRT4wyA2oGAtubnRNaQ0kwc0ICRM8pQ+1OUZtZQreIJL8S1OtaFLt8ZZExwiNtozHA9ImeK0SofYHlJupCuyr7sDKwIxe2Vi/ENqwKYWtTop+GwK7NNJRM3Wr7lB9Kia7q9qRMdH2f4N+JGRzQP9mjiIA32W5Mov2tv2GkI2IWDRBe4SCPIHRQb9yeRaIySDFqGC0wYMUujuhfrr+9kWp4UYee9UY9FkRBbrZj0IPUGYMcnSppqqeEoCce6fgPcDR4rI162UutSDjkRTfS2zPgBeM4jfG7TQUeAzqSa6/ayApoPD8/aBfciowK9JC4wYTFXVqUZ2kqCFziOpRstea3kO8BwblycB/0M9e+Qr/yQgZJ9V1U0tg1AOBfEWEaoB7wXW9yOdFviufRt4Ps7fSoPszBtUdVPTWkmTXrnaaeNkT7xEZJ6InCwiPxORNRbZGnQvwswGzMwe9VeLvTHZkGxk9w9osdWAZH1ERDYOMnoVeOtUAu1OP8mcn0wrgQuziF5Zw9hdR8yiwZPwm1uMy/14ekpmGMTB4atmp/JKkP7zJ3lPqh7ANTU+XkSOF5GviMjKoE9YdQItMI7IcEx5sjhOPYWkg2jvYfP/Krtv/dRi+Y19NXUJQq2Ftc/0EapurQUH2/ttfX878O9GFMZt3B2Pywppqi/gm0XknSJytYg8ICK/FpHXWvQmHe3y9/QYXGuZfU0T9ZQg3grUvoirdLy/X/uNkaOyiPzePtsYrg/qapurO3qi36BSr2ZVgXsHPmmdWiiUJqIbKyrK1EWg3WLlkF3rI8EiXxuAVuky4A+DsDJoQRoXUm+10K9r2ogzirtARFYMWHvlT2vbp8q9J1PZd7sxuaDFNR85JPekmfC1kVnsCiOV11uk5wYRWZVKfdR6HXNBq5LNcBHArO6f33QeDNZGHdyZRAXXJeKVuKa6/Yhy+nt0t4g82OTEH1b9NmqJwiS2CvFr7nJVnYXzoJqpqpubJu4g4CMWlaoFpPv3IvJjizyFWqyqiHxeVU/GpVsrQSRrnRH1mcDFqnoNcLWtGfvg7CCeZZ9rt35fq49kqeo2uJTmr0Tk3pSg/WmZCFWdg2ur8ysjfh2lsG2MVSfjoCnjnIF7iWA9PGQRhzX2wKcOyMrgU75qMcsWKwNIp21ik/vsATZ1Ti/WB9hpeNSwMkgnNCorPtCe7ZQh2oTGg9dKXAr0fvs611yUH2ykJ/En9D71tTwwiM5niWXA6kGuAxYdKInIIlU9D9eQt58psPvDfo5N1p6DRiSVn7433n7j/CA48a8NnkGoS/vvoILOj++Kpf2qwO+D+7kOOBvXCmexkbEZwCtwNhCbNvg9L7LPo31Mo6n9+Yx0f88GacGaqp4CfNH2j7VEuHupqovspNdppY2vcvi4iHwmg+qyvojaVHUGrodTv4lOGVgtIr/L4Zq2B07o8/WMAQ+IyB8zvI49gcOapBt0ElYWhvf5zy2akj4P2HoINFgb7ACzwRbX9fa1oZ4iqCwirC7q85iaFZzwJaMGyWPAEhG5btBi2oDAbYnTy/QrgjUVmC8itzW6huD+Hm2Rk/ERslUZwwmw78NVvVVSUTxNjTX/PVdbNqBZY+j9gIPt/feJyHVNnvnOuH6EG4MU+xjwsIhcPqBxVgoqFmst3vc3uEjquI2fO7MWlBeVgCxUh5p2hop9/Ui6+mnE76PE64mIaGxaOFk1FhERA5gz5cAl3b/iPstwpgi7ZZj+/TOGkDAkAwzbVyfTNWV5PYN+NkUelm1OhaUhNU8lSDHU8tDm5DimNMuq6gFdZ9traNZLb1TmbJdzs2WUNnUvtYnVQrXFPde8K/kbXEONCMrUw5ydpgj9e7bJQKPT7/LMSSWkmyzXNJlFjsNG2uPciNfZRfueODczvJdFvueRUNFUuLeixwqQGaEYLiIiIiIiIiIiok6wFvZY+XWYqs7wLRzirYyIiIiIiIiIqBOspT2WQe8IHDfC+pmIiIiIiIiIiKZkaR7d95Py6cQXxDRhRERERERERMQzCdYNOHMz6aHb+EuszUktll9HRERERERERDw9RXgt3QndfR+1vYGXWxQrpgkjIiIiIiIiIgBvfX8FvffOeqePXsUoVkREREREREREPep0ferv3YjdjwXeYr4gMYoVEREREREREQGgqlup6mJrgVPVzlG1FjsPq+oeZukfSVZERERERETESCOxZs2PAj/tIU3oG1xuC5xjWiyJqcKIiIiIiIgIRr0Zq33dT1XXWUSqpt1ho339nP2s2NQ1IiIiIiIiIpIs+/oTI0qVLglWVVXH7c9n+J8Z04URERERERERo0ywSvb1RRa9qmpv8MTs9PBnx2hWRERERERExKhHsS42kjTeA8GqBSTrUlXdIxKtiIiIiIiIiEiwVA9U1bVGlGo9RrJ8BGyZqv6/MFVoRCuSrYiIiIiIiIhJC0mnCkWkqqpfAt4PbASm9Pizq9Rb6lwPnA38r4isT5E6afRZIiIiIiIiIp6+r1q1Pg1kPiIilXiLikuwxP5tG+CPwL64lji9itV9I2j//bcAvwb+DNwgIivjI4iIiIiIiOhKM10L93DryBJRZIKVimIdDlwNTDWCNJEIU5WnN4kGWAHcAdwNLLe/r7Xfo/HRREREREREPA2/FZEHG+zbzwFmAReHWaKIghEse1hlEamo6nuBrwAVoNyH31cz8iSxrU5ERERERERXmAt8GLgSF7jYGng38CFgAzBLRFarqjRKJUYUg2CJNYKuqur3gTcC48BYH3+3BmHOOBAiIiIiIiJa75ljQQboCWAGsLn92z3AgSLyRCRYBSZYKT1WCbgQeDlO9D4WBekRERERERGZE6yavcJgx0ZchqkCHAPcaoL3qMvKGU3TdJ79isg4cDLwC1xF4XiMOEVERERERJB1QKRk5EqNUFWNXFVtf36V7d2leLsKHMEKrRREpKaqmwM/AV5sD7YUI1kREREREREDh9cvl1IRrfD/E+AR4LkicpuqloPv8/u9ALWYPiTfCFYQyaoZyVqDSxOebYxZAg1VREREREREBANJDSYNolISvEr2vq2BC1R1HxGpiEhNRNReNRGpRnJFcSJY6UiW/fk9wJftoY4H0awY0YqIiIiIiKDv1YMrgRNoXGzWyK/yo8BPcVEtgB1xVg6/tX2bSLYKQrAIhO8W1XoR8DngUHu41T5XGUZERERERDDCacEEWAIcIiKPqeo5wDtSnVK89VEVJ+O5GdgEeDVwkBGzGrAtTqd1moic6T0v420mvxRhWvhu5KosIr8BjgNOx/lveOFdNYrgIyIiIiIi6EcApBSQqfUNSJgA9wEvEpHXicjnReTTInIw8DKcjcOOQSDkw6o6y2yYYtapKBEsGji+25+PBD4JnMTT3dujoWhERERERMTEcC2u48mLgempIEYFeI6IXKuqY6G/pAVEXg78CBfVSoDfAf8PeKBVmjDMWMXbnzHBShuS2t9PBE4BXmqDIPTuCAV5EREREREREZ2J3KVJC7oS8EMReb2Rq4onTLY/l6wryxXA0cB7ReQ7/v+jBovipAibpAyrqprYw7pSRP7BHuQ3gIVBhUPYz7Bir1pQRhofdERERERExDPh98xG++QdRqY0JEz255qqJsAlwN+JyHeC/bpV5ApVHVPVA+OtzymC1aTLtwbVhtOBZwEvAI4H9sFZ+8e0YURERERExMQjWx8Vkc/6HsJt+gsnrVJ+gSZrzEjZZsDxIjIeI17do9zPHxakChPL3a4HLgcut3/bDtgTeA6wH7AbsBWuumF64K8VERERERER0RxVnK5qz+DvzfbmihGkWruslO3hNeA84MpIrnrH/weoJdyxl14yPQAAAABJRU5ErkJggg==";
  var logo = new Image();
  logo.src = LOGO_DATA;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // Whole euros stay short (€7). Cents always show two digits (€12.99).
  function formatPrice(value) {
    var rounded = Math.round(Number(value) * 100) / 100;
    return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2);
  }

  function money(value) {
    return "\u20AC" + formatPrice(value);
  }

  function wrap(ctx, text, maxWidth) {
    var words = String(text).split(" ");
    var lines = [];
    var line = "";

    function pushWord(word) {
      var next = line ? line + " " + word : word;

      if (ctx.measureText(next).width <= maxWidth) {
        line = next;
        return;
      }

      if (line) lines.push(line);
      line = "";

      // A word that is wider than the line breaks letter by letter.
      var part = "";
      String(word).split("").forEach(function (letter) {
        if (paintedWidth(part + letter) > maxWidth) {
          lines.push(part);
          part = letter;
        } else {
          part += letter;
        }
      });
      line = part;
    }

    function paintedWidth(value) {
      return ctx.measureText(value).width;
    }

    words.forEach(pushWord);

    if (line) lines.push(line);
    return lines;
  }

  function dotRule(ctx, x1, x2, y) {
    ctx.save();
    ctx.strokeStyle = "#4a4a45";
    ctx.lineWidth = 2;
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
    ctx.restore();
  }

  function draw(canvas, data) {
    var ctx = canvas.getContext("2d");
    var right = W - PAD;
    var inner = W - PAD * 2;
    var y = 72;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = RULE;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);

    // The WebNex logo file itself, in white on the dark card.
    var logoW = 320;
    var logoH = logo.naturalWidth
      ? Math.round((logoW * logo.naturalHeight) / logo.naturalWidth)
      : 90;

    if (logo.complete && logo.naturalWidth) {
      ctx.drawImage(logo, PAD, y, logoW, logoH);
    } else {
      ctx.fillStyle = INK;
      ctx.font = "italic 800 44px " + FONT;
      ctx.fillText("WEB NEX", PAD, y + 64);
    }

    // Label on the other side of the logo
    ctx.fillStyle = MUTED;
    ctx.font = "500 18px " + MONO;
    var label = "ORDER CARD";
    ctx.fillText(label, right - ctx.measureText(label).width, y + 44);
    ctx.fillStyle = FAINT;
    ctx.font = "500 15px " + MONO;
    var no = "No. " + data.id;
    ctx.fillText(no, right - ctx.measureText(no).width, y + 70);

    y += Math.max(logoH, 60) + 62;

    // Title, recipe style
    ctx.fillStyle = INK;
    ctx.font = "800 80px " + FONT;
    ctx.fillText(data.name + " website", PAD, y);
    y += 40;

    ctx.fillStyle = MUTED;
    ctx.font = "400 24px " + FONT;
    ctx.fillText("Serves one business \u00B7 " + data.meta + " \u00B7 " + (data.note || "average price"), PAD, y);
    y += 28;

    ctx.strokeStyle = RULE;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(right, y);
    ctx.stroke();
    y += 56;

    // Ingredients
    ctx.fillStyle = MUTED;
    ctx.font = "500 18px " + MONO;
    ctx.fillText("INGREDIENTS", PAD, y);
    y += 46;

    // A custom order has no package price of its own, only the parts and the fee.
    var rows = (data.price ? [{ label: data.name + " package", price: data.price }] : []).concat(data.extras);
    var rowGap = rows.length > 9 ? 38 : rows.length > 6 ? 44 : rows.length > 4 ? 54 : rows.length > 2 ? 62 : 74;
    var stepGap = rows.length > 9 ? 40 : rows.length > 6 ? 44 : rows.length > 4 ? 50 : rows.length > 2 ? 56 : 64;
    var footerTop = H - 130;

    rows.forEach(function (row) {
      ctx.fillStyle = INK;
      ctx.font = "400 28px " + FONT;
      ctx.fillText(row.label, PAD, y);
      var labelW = ctx.measureText(row.label).width;

      var priceText = money(row.price);
      ctx.font = "400 26px " + MONO;
      var priceW = ctx.measureText(priceText).width;
      ctx.fillStyle = MUTED;
      ctx.fillText(priceText, right - priceW, y);

      dotRule(ctx, PAD + labelW + 18, right - priceW - 18, y - 9);
      y += rowGap;
    });

    if (!data.extras.length) {
      ctx.fillStyle = FAINT;
      ctx.font = "400 24px " + FONT;
      ctx.fillText("No extras. Just the package.", PAD, y - 18);
      y += 22;
    }

    if (!rows.length) {
      ctx.fillStyle = FAINT;
      ctx.font = "400 24px " + FONT;
      ctx.fillText("Write to us for a custom price.", PAD, y - 18);
      y += 22;
    }

    y += 12;
    ctx.strokeStyle = RULE;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(right, y);
    ctx.stroke();
    y += 62;

    // Total
    ctx.fillStyle = MUTED;
    ctx.font = "500 20px " + MONO;
    ctx.fillText("TOTAL, NEGOTIABLE", PAD, y);
    ctx.fillStyle = INK;
    ctx.font = "800 88px " + FONT;
    var totalText = money(data.total);
    ctx.fillText(totalText, right - ctx.measureText(totalText).width, y + 8);
    y += 34;

    ctx.fillStyle = MUTED;
    ctx.font = "400 20px " + FONT;
    ctx.fillText("50% upfront, 50% before delivery. Prices in EUR.", PAD, y);
    y += 64;

    // Method
    ctx.fillStyle = MUTED;
    ctx.font = "500 18px " + MONO;
    ctx.fillText("METHOD \u2014 SEND US THIS WITH YOUR EMAIL", PAD, y);
    y += 46;

    var steps = [
      ["Logo", "A file if you have one, PNG or SVG."],
      ["Pictures", "Your best photos. Good to have, not required."],
      ["Colours and layout", "Colours you like, or a site you like."],
      ["Contact details", "Phone, email, opening hours."],
      ["Address", "Optional, if people come to your door."]
    ];

    steps.forEach(function (step, index) {
      ctx.fillStyle = FAINT;
      ctx.font = "500 18px " + MONO;
      ctx.fillText("0" + (index + 1), PAD, y);

      ctx.fillStyle = INK;
      ctx.font = "600 24px " + FONT;
      ctx.fillText(step[0], PAD + 52, y);

      ctx.fillStyle = MUTED;
      ctx.font = "400 22px " + FONT;
      ctx.fillText(step[1], PAD + 340, y);
      y += stepGap;
    });

    // Your note, only when the space is there
    var noteLines = [];
    if (data.wish) {
      ctx.font = "italic 400 24px " + FONT;
      noteLines = wrap(ctx, data.wish, inner).slice(0, 4);
    }

    var noteGap = 18;
    var noteLabel = 38 + 36;
    var goodHeight = 22 + 38 + 36 + 3 * 34;

    var allNoteLines = noteLines.length;

    while (noteLines.length > 0 && y + noteGap + noteLabel + noteLines.length * 32 > footerTop - 56) {
      noteLines.pop();
    }

    // A cut note ends with a mark, so it does not look like a typo.
    if (noteLines.length && noteLines.length < allNoteLines) {
      var last = noteLines[noteLines.length - 1];
      while (last.length > 4 && ctx.measureText(last + " \u2026").width > inner) {
        last = last.slice(0, -1);
      }
      noteLines[noteLines.length - 1] = last.replace(/[\s\u2026]+$/, "") + " \u2026";
    }

    if (noteLines.length) {
      y += noteGap;
      ctx.strokeStyle = RULE;
      ctx.beginPath();
      ctx.moveTo(PAD, y - 8);
      ctx.lineTo(right, y - 8);
      ctx.stroke();
      y += noteLabel;

      ctx.fillStyle = MUTED;
      ctx.font = "500 18px " + MONO;
      ctx.fillText("YOUR NOTE", PAD, y - 36);

      ctx.fillStyle = INK;
      ctx.font = "italic 400 24px " + FONT;
      noteLines.forEach(function (line) {
        ctx.fillText(line, PAD, y);
        y += 32;
      });
    }

    // Good to know, only when the space is there
    if (y + goodHeight < footerTop - 6) {
      y += 22;
      ctx.strokeStyle = RULE;
      ctx.beginPath();
      ctx.moveTo(PAD, y - 8);
      ctx.lineTo(right, y - 8);
      ctx.stroke();
      y += 38;

      ctx.fillStyle = MUTED;
      ctx.font = "500 18px " + MONO;
      ctx.fillText("GOOD TO KNOW", PAD, y);
      y += 36;

      [
        "One email starts the work. No forms, no accounts.",
        "Every price is negotiable, the package price too.",
        "You own the files at the end, with no monthly fee."
      ].forEach(function (line) {
        ctx.fillStyle = INK;
        ctx.fillRect(PAD, y - 9, 5, 5);
        ctx.fillStyle = MUTED;
        ctx.font = "400 22px " + FONT;
        ctx.fillText(line, PAD + 26, y);
        y += 34;
      });
    }

    // Footer
    var footY = H - 130;
    ctx.strokeStyle = RULE;
    ctx.beginPath();
    ctx.moveTo(PAD, footY);
    ctx.lineTo(right, footY);
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.font = "500 26px " + MONO;
    ctx.fillText(EMAIL, PAD, footY + 50);

    ctx.fillStyle = FAINT;
    ctx.font = "400 17px " + FONT;
    ctx.fillText("Ask us for a different plan, page or price. Everything is negotiable.", PAD, footY + 86);

    if (logo.complete && logo.naturalWidth) {
      var footW = 160;
      var footH = Math.round((footW * logo.naturalHeight) / logo.naturalWidth);
      ctx.drawImage(logo, right - footW, footY + 38, footW, footH);
    } else {
      ctx.fillStyle = INK;
      ctx.font = "italic 800 22px " + FONT;
      var mark = "WEB NEX";
      ctx.fillText(mark, right - ctx.measureText(mark).width, footY + 50);
    }

  }

  // Plan, date and time. The time keeps every file name different, so a second order is never lost.
  function makeOrderId(planKey) {
    var d = new Date();
    var code = planKey.slice(0, 2).toUpperCase();
    if (planKey === "onepage") code = "OP";
    if (planKey === "custom") code = "CU";
    return code + "-" + (d.getFullYear() % 100) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") +
      "-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + String(d.getSeconds()).padStart(2, "0");
  }

  // Reads the order from the page address: ?plan=&total=&extras=
  function readOrder(search) {
    var params = new URLSearchParams(search || "");
    var key = String(params.get("plan") || "").toLowerCase();
    var plan = PLANS[key];
    if (!plan) return null;

    var extras = [];
    (params.get("extras") || "").split(" \u00B7 ").forEach(function (part) {
      var text = part.trim();
      if (!text) return;
      var match = text.match(/^(.*) \u20AC(\d+)$/);
      if (match) extras.push({ label: match[1], price: Number(match[2]) });
    });

    var total = 0;

    // The total is always the sum of the lines that the card prints.
    total = Math.round((plan.price + extras.reduce(function (sum, item) { return sum + item.price; }, 0)) * 100) / 100;

    return {
      key: key,
      name: plan.name,
      meta: plan.meta,
      note: plan.note || "average price",
      price: plan.price,
      extras: extras,
      total: total,
      id: makeOrderId(key)
    };
  }

  function makePicture(order) {
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    draw(canvas, order);
    return canvas;
  }

  function whenReady(callback) {
    if (logo.complete && logo.naturalWidth) {
      callback();
      return;
    }

    if (logo.decode) {
      logo.decode().then(callback).catch(callback);
    } else {
      logo.onload = callback;
      logo.onerror = callback;
    }
  }

  function fileName(order) {
    return "WebNex-order-" + (order && order.id ? order.id : "card") + ".png";
  }

  function clickLink(href, name) {
    try {
      var link = document.createElement("a");
      link.href = href;
      link.download = name;
      link.type = "image/png";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      return true;
    } catch (error) {
      return false;
    }
  }

  function pngData(canvas) {
    try {
      return canvas.toDataURL("image/png");
    } catch (error) {
      return "";
    }
  }

  function pngBytes(dataUrl) {
    var base64 = dataUrl.split(",")[1] || "";
    var binary = window.atob(base64);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function isPhone() {
    return window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  }

  // Saves the file as a PNG. All of it runs inside the click, so no browser blocks it.
  function save(canvas, name, next) {
    var answered = false;

    function done(ok, mode) {
      if (answered) return;
      answered = true;
      if (next) next(ok, mode || "download");
    }

    var dataUrl = pngData(canvas);
    if (!dataUrl) {
      done(false);
      return;
    }

    // Phones get the share menu, which has "Save image" in it.
    if (isPhone() && window.File && navigator.canShare) {
      try {
        var file = new File([pngBytes(dataUrl)], name, { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "WebNex order" }).then(
            function () { done(true, "share"); },
            function () { done(clickLink(dataUrl, name), "download"); }
          );
          return;
        }
      } catch (error) {}
    }

    // A computer saves the file with one click. No dialog, nothing to block it.
    done(clickLink(dataUrl, name), "download");
  }

  window.webnexOrderCard = {
    plans: PLANS,
    formatPrice: formatPrice,
    readOrder: readOrder,
    makeOrderId: makeOrderId,
    makePicture: makePicture,
    fileName: fileName,
    whenReady: whenReady,
    save: save,
    isPhone: isPhone,
    draw: function (canvas, order) {
      draw(canvas, order);
    }
  };
})();
