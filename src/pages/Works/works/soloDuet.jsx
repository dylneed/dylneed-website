import theSinkingCallPdf from "../../../assets/works/the-sinking-call.pdf"
import theSinkingCallMidiMp3 from "../../../assets/works/the-sinking-call-midi.mp3"
import faultingPdf from "../../../assets/works/faulting.pdf"
import faultingLamnthMp3 from "../../../assets/works/faulting-lamnth.mp3"
import thinTheVeilPdf from "../../../assets/works/thin-the-veil.pdf"
import thinTheVeil2020Mp3 from "../../../assets/works/thin-the-veil-2020.mp3"
import houseFirePdf from "../../../assets/works/theres-no-good-outcome-from-a-house-fire.pdf"
import houseFireMp3 from "../../../assets/works/theres-no-good-outcome-from-a-house-fire-midi.mp3"
import downhillMp3 from "../../../assets/works/downhill-midi.mp3"
import downhillPdf from "../../../assets/works/downhill.pdf"
import noiseEtudePdf from "../../../assets/works/noise-etude.pdf"
import noiseEtudeSelfMp3 from "../../../assets/works/noise-etude-self.mp3"


const soloDuet = {
  title: "Solos and Duets",
  url: "solo-duet",
  works: [
    // {
    //   title: "A House Without Kindness",
    //   year: 2027,
    //   ensemble: "solo Piano",
    //   performances :[{
    //     ensemble: "Dylan Needleman",
    //     year: 2027,
    //     bandcampUrl: ""
    //   }]
    // },
    // {
    //   title: "All Art Is Useless",
    //   year: 2027,
    //   ensemble: "solo Piano",
    //   text: {
    //     work: "The Picture of Dorian Grey",
    //     workPrefix: "from the preface to",
    //     author: "Oscar Wilde",
    //   },
    //   performances :[{
    //     ensemble: "Dylan Needleman",
    //     year: 2027,
    //     bandcampUrl: ""
    //   }]
    // },
    {
      title:"Noise Étude",
      year:2026,
      ensemble: "Viola and Live Electronics",
      selected:false,
      pdf: noiseEtudePdf,
      performances:[
        {
        ensemble: "Dylan Needleman",
        year: 2026,
        mp3: noiseEtudeSelfMp3,
        // bandcampUrl: "",
      }
    ]
    },
    {
      title: "The Sinking Call",
      year: 2025,
      selected: false,
      pdf: theSinkingCallPdf,
      ensemble: "Tenor Saxophone, Baritone Saxophone, and Fixed Media",
      performances: [{
        midiRealization: true,
        mp3: theSinkingCallMidiMp3,
      }]
    },
    {
      title: "There's No Good Outcome From A House Fire",
      year: 2025,
      selected: false,
      pdf: houseFirePdf,
      ensemble: "Solo Piano",
      performances: [{
        midiRealization: true,
        mp3: houseFireMp3
      }]
    },
    {
      title: "Faulting",
      year: 2025,
      ensemble: "Violin, Cimbalom, and Fixed Media",
      selected: true,
      pdf: faultingPdf,
      performances: [{
        ensemble:"the Lamnth Duo",
        year:2025,
        mp3: faultingLamnthMp3,
        bandcampUrl: "https://dylanneedleman.bandcamp.com/track/faulting"
      }]
    },
    {
      title: "Downhill",
      year: 2022,
      selected:false,
      ensemble: "Solo Mandolin",
      pdf: downhillPdf,
      performances: [{
        midiRealization: true,
        mp3: downhillMp3,
      }]
    },
    {
      title:"Rest",
      year:2020,
      selected: false,
      ensemble:"Piano Four Hands"
    },
    {
      title: "Thin the Veil",
      year: 2020,
      ensemble: "Flute and Cello",
      selected: false,
      pdf: thinTheVeilPdf,
      performances: [{
        ensemble:"Christopher Story and Lori Beth Sussman",
        year:2020,
        mp3: thinTheVeil2020Mp3,
        bandcampUrl:"https://dylanneedleman.bandcamp.com/track/thin-the-veil",}]
    }
  ],
}

export default soloDuet
