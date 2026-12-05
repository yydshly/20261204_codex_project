param(
    [Parameter(Mandatory)][string]$Plan,
    [Parameter(Mandatory)][string]$Destination
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$speaker = New-Object System.Speech.Synthesis.SpeechSynthesizer
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(
    32000,
    [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,
    [System.Speech.AudioFormat.AudioChannel]::Mono
)
try {
    $speaker.SelectVoice('Microsoft Kangkang')
    $lines = @(Get-Content -Raw -Encoding UTF8 -LiteralPath $Plan | ConvertFrom-Json)
    for ($i = 0; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]
        $speaker.Rate = if ($line.quote) { -2 } else { -1 }
        $path = Join-Path -Path $Destination -ChildPath ('{0:D4}.wav' -f $i)
        $speaker.SetOutputToWaveFile($path, $format)
        $speaker.Speak([string]$line.text)
        $speaker.SetOutputToNull()
    }
} finally {
    $speaker.Dispose()
}
