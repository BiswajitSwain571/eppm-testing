# ============================================================
#  BIPROS EPPM -- My Agent
#  Run this script whenever you want to generate or update
#  manual test cases for any page or integration flow.
# ============================================================

$Host.UI.RawUI.WindowTitle = "BIPROS EPPM -- My Agent"

function Write-Header {
    Clear-Host
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor Cyan
    Write-Host "   BIPROS EPPM  --  My Agent" -ForegroundColor Cyan
    Write-Host "============================================================" -ForegroundColor Cyan
    Write-Host ""
}

function Write-Section($text) {
    Write-Host ""
    Write-Host "  $text" -ForegroundColor Yellow
    Write-Host "  $("-" * $text.Length)" -ForegroundColor DarkGray
}

function Prompt-Input($label, $default = "") {
    if ($default) {
        Write-Host "  $label " -NoNewline -ForegroundColor White
        Write-Host "[$default] " -NoNewline -ForegroundColor DarkGray
    } else {
        Write-Host "  $label " -NoNewline -ForegroundColor White
    }
    $val = Read-Host
    if (-not $val -and $default) { return $default }
    return $val
}

function Prompt-YesNo($label, $default = "n") {
    $hint = if ($default -eq "y") { "Y/n" } else { "y/N" }
    Write-Host "  $label " -NoNewline -ForegroundColor White
    Write-Host "($hint) " -NoNewline -ForegroundColor DarkGray
    $val = Read-Host
    if (-not $val) { return $default }
    return $val.Trim().ToLower()
}

function Show-PageList {
    Write-Header
    Write-Host "  Running: npm run agent:list" -ForegroundColor DarkGray
    Write-Host ""
    npm run agent:list
    Write-Host ""
    Write-Host "  Press any key to return to the menu..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

function Run-PageAnalysis {
    Write-Header
    Write-Section "Page Analysis"

    Write-Host ""
    Write-Host "  Common pages: Users, Profiles, Projects, Portfolios, EPS, Reports," -ForegroundColor DarkGray
    Write-Host "                ResourceTypes, Skills, Formulas, Settings, Calendars" -ForegroundColor DarkGray
    Write-Host "  (Choose option 3 from the main menu to see the full list)" -ForegroundColor DarkGray
    Write-Host ""

    $page = Prompt-Input "Page name:"
    if (-not $page) {
        Write-Host "  Page name is required." -ForegroundColor Red
        Start-Sleep -Seconds 2
        return
    }

    $exportCsv = Prompt-YesNo "Also export to CSV?"
    $headless  = Prompt-YesNo "Run browser headless (no visible window)?"

    $argList = @("--page", $page)
    if ($exportCsv -eq "y") { $argList += "--export"; $argList += "csv" }
    if ($headless  -eq "y") { $argList += "--headless" }

    Write-Host ""
    Write-Host "  Running agent..." -ForegroundColor DarkGray
    Write-Host ""

    npm run agent:analyze -- @argList

    Write-Host ""
    Write-Host "  Press any key to return to the menu..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

function Run-IntegrationAnalysis {
    Write-Header
    Write-Section "Integration Analysis"

    Write-Host ""
    Write-Host "  Provide the interconnected pages and how data flows between them." -ForegroundColor DarkGray
    Write-Host "  Example pages: DPR,DBS  or  Activities,DPR,DBS  or  Projects,EPS" -ForegroundColor DarkGray
    Write-Host ""

    $pages = Prompt-Input "Pages (comma-separated, e.g. DPR,DBS):"
    if (-not $pages) {
        Write-Host "  Pages are required." -ForegroundColor Red
        Start-Sleep -Seconds 2
        return
    }

    $flow   = Prompt-Input "Data flow description:" "Data created in one module flows into and affects the other modules."
    Write-Host ""
    Write-Host "  (Optional) Module relationships / dependencies" -ForegroundColor DarkGray
    $deps   = Prompt-Input "Dependencies (Enter to skip):"
    Write-Host ""
    Write-Host "  (Optional) Where should results be visible?" -ForegroundColor DarkGray
    $output = Prompt-Input "Output location (Enter to skip):"

    $exportCsv = Prompt-YesNo "Also export to CSV?"

    $argList = @("--integration", "--pages", $pages, "--flow", $flow)
    if ($deps)             { $argList += "--dependencies"; $argList += $deps }
    if ($output)           { $argList += "--output";       $argList += $output }
    if ($exportCsv -eq "y"){ $argList += "--export";       $argList += "csv" }

    Write-Host ""
    Write-Host "  Running agent..." -ForegroundColor DarkGray
    Write-Host ""

    npm run agent:analyze -- @argList

    Write-Host ""
    Write-Host "  Press any key to return to the menu..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

function Run-BatchAllPages {
    Write-Header
    Write-Section "Batch -- Analyse All Pages"

    Write-Host ""
    Write-Host "  This will analyse every page one by one and generate test cases for each." -ForegroundColor DarkGray
    Write-Host "  It may take 15-30 minutes depending on page count and network speed." -ForegroundColor DarkGray
    Write-Host ""

    $exportCsv = Prompt-YesNo "Also export CSV for each page?"
    $headless  = Prompt-YesNo "Run headless (recommended for batch)?" "y"
    $confirm   = Prompt-YesNo "Start batch run now?"

    if ($confirm -ne "y") {
        Write-Host "  Cancelled." -ForegroundColor DarkGray
        Start-Sleep -Seconds 1
        return
    }

    $pages = @(
        "Users","Profiles","Organisations","UserAccess","RiskScoringMatrix",
        "WBSTemplates","UnitRateMaster","CostAccounts","Integrations","UserDefinedFields","Settings",
        "Dashboard","Portfolios","Projects","EPS","OBS","Dashboards",
        "Reports","Analytics",
        "Calendars",
        "Permits","WorkflowReference",
        "ResourceTypes","ResourceRoles","Resources","LabourMaster",
        "Categories","EmploymentTypes","Skills","SkillLevels",
        "RiskLibrary","RiskCategories","WorkActivities","ProductivityNorms","ProjectCategories","Formulas"
    )

    $total   = $pages.Count
    $success = 0
    $failed  = @()

    foreach ($page in $pages) {
        $done = $success + $failed.Count + 1
        Write-Host ""
        Write-Host "  [$done/$total] Analysing: $page" -ForegroundColor Cyan

        $argList = @("--page", $page)
        if ($headless  -eq "y") { $argList += "--headless" }
        if ($exportCsv -eq "y") { $argList += "--export"; $argList += "csv" }

        npm run agent:analyze -- @argList
        if ($LASTEXITCODE -eq 0) {
            $success++
            Write-Host "         OK" -ForegroundColor Green
        } else {
            $failed += $page
            Write-Host "         FAILED -- skipping" -ForegroundColor Red
        }
    }

    Write-Host ""
    Write-Host "  ----------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "  Batch complete.  Success: $success / $total" -ForegroundColor Green
    if ($failed.Count -gt 0) {
        Write-Host "  Failed pages : $($failed -join ', ')" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "  Press any key to return to the menu..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

# ── Check API key before showing menu ────────────────────────────────────────

$envFile = Join-Path $PSScriptRoot "env\.env.local"
$apiKey  = ""
if (Test-Path $envFile) {
    $match = Select-String -Path $envFile -Pattern "^ANTHROPIC_API_KEY=(.+)"
    if ($match) { $apiKey = $match.Matches[0].Groups[1].Value.Trim() }
}

if (-not $apiKey) {
    Write-Header
    Write-Host "  ANTHROPIC_API_KEY is not set." -ForegroundColor Red
    Write-Host ""
    Write-Host "  Add it to env\.env.local:" -ForegroundColor White
    Write-Host "    ANTHROPIC_API_KEY=sk-ant-..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  Get your key at: https://console.anthropic.com/" -ForegroundColor DarkGray
    Write-Host ""
    Write-Host "  Press any key to exit..." -ForegroundColor DarkGray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

# ── Main menu loop ────────────────────────────────────────────────────────────

while ($true) {
    Write-Header

    Write-Host "  Select an option:" -ForegroundColor White
    Write-Host ""
    Write-Host "    1.  Page Analysis        -- analyse one page, generate/update test cases" -ForegroundColor White
    Write-Host "    2.  Integration Analysis  -- test cases for interconnected modules" -ForegroundColor White
    Write-Host "    3.  List Available Pages  -- see all 37 supported page names" -ForegroundColor White
    Write-Host "    4.  Batch All Pages       -- analyse every page in one go" -ForegroundColor White
    Write-Host "    5.  Exit" -ForegroundColor White
    Write-Host ""

    $choice = Prompt-Input "Choice (1-5):"

    switch ($choice) {
        "1" { Run-PageAnalysis }
        "2" { Run-IntegrationAnalysis }
        "3" { Show-PageList }
        "4" { Run-BatchAllPages }
        "5" { Write-Host ""; exit 0 }
        default {
            Write-Host "  Invalid choice. Enter 1-5." -ForegroundColor Red
            Start-Sleep -Seconds 1
        }
    }
}
