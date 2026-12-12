$ErrorActionPreference = 'Stop'

try {
    $articleFiles = @(Get-ChildItem -LiteralPath $PSScriptRoot -Filter '*.txt' -File | Sort-Object Name)
    if ($articleFiles.Count -eq 0) {
        throw 'No .txt article files were found.'
    }

    $articles = @()
    foreach ($file in $articleFiles) {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        $lines = [regex]::Split($content, "\r?\n")
        if ($lines.Count -lt 4 -or $lines[0] -cne '---') {
            throw "$($file.Name): expected a metadata block between --- lines."
        }

        $closingIndex = -1
        for ($index = 1; $index -lt $lines.Count; $index++) {
            if ($lines[$index] -ceq '---') {
                $closingIndex = $index
                break
            }
        }
        if ($closingIndex -le 1) {
            throw "$($file.Name): expected a metadata block between --- lines."
        }

        $metadataJson = [string]::Join([Environment]::NewLine, $lines[1..($closingIndex - 1)])
        try {
            $metadata = ConvertFrom-Json -InputObject $metadataJson -ErrorAction Stop
        }
        catch {
            throw "$($file.Name): invalid JSON metadata. $($_.Exception.Message)"
        }
        if ($null -eq $metadata -or $metadata -is [array]) {
            throw "$($file.Name): metadata must be a JSON object."
        }

        foreach ($field in @('date', 'title', 'summary', 'file')) {
            $property = $metadata.PSObject.Properties[$field]
            if ($null -eq $property -or [string]::IsNullOrWhiteSpace([string]$property.Value)) {
                throw "$($file.Name): metadata field '$field' is required."
            }
        }

        $dateValue = [string]$metadata.date
        $parsedDate = [datetime]::MinValue
        if (-not [datetime]::TryParseExact(
                $dateValue,
                'yyyy-MM-dd',
                [Globalization.CultureInfo]::InvariantCulture,
                [Globalization.DateTimeStyles]::None,
                [ref]$parsedDate
            )) {
            throw "$($file.Name): date must use yyyy-MM-dd format."
        }
        if ([string]$metadata.file -cne $file.Name) {
            throw "$($file.Name): metadata file must match the text file name."
        }
        if ($closingIndex -ge ($lines.Count - 1) -or
            [string]::IsNullOrWhiteSpace([string]::Join("`n", $lines[($closingIndex + 1)..($lines.Count - 1)]))) {
            throw "$($file.Name): article body is empty."
        }

        $articles += [PSCustomObject]@{
            date    = $dateValue
            title   = [string]$metadata.title
            summary = [string]$metadata.summary
            file    = [string]$metadata.file
        }
    }

    $sortedArticles = @($articles | Sort-Object -Property date -Descending)
    $json = ConvertTo-Json -InputObject $sortedArticles -Depth 3
    $outputPath = Join-Path $PSScriptRoot 'articles.json'
    [System.IO.File]::WriteAllText(
        $outputPath,
        $json + [Environment]::NewLine,
        [System.Text.UTF8Encoding]::new($false)
    )

    Write-Host "Generated $($sortedArticles.Count) article(s) in articles.json."
}
catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
}
