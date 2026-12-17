<?php
// Formulieren minagallery.nl (opdracht Sebastiaan 15-12-2026): open call ("proposal") en MINA's Playground ("playground").
// Stuurt naar info@thefritzamsterdam.com (zelfde inbox als het MINA-formulier op de Fritz-site).
// Geen opslag op de server. Geen kopie naar de afzender (voorkomt misbruik als spam-relay).
// Antwoord: JSON als de pagina met fetch verstuurt (Accept: application/json), anders een 303 terug naar de site.

$TO = 'info@thefritzamsterdam.com';
$FROM = 'noreply@minagallery.nl';

$json = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
function done($ok, $anchor) {
    global $json;
    if ($json) { header('Content-Type: application/json; charset=utf-8'); echo json_encode(['ok' => $ok]); exit; }
    $page = $anchor === 'pg-book' ? '/playground/' : '/';
    header('Location: ' . $page . '?sent=' . ($ok ? '1' : '0') . '#' . $anchor, true, 303); exit;
}
function field($k, $max = 200) {
    $v = (isset($_POST[$k]) && is_string($_POST[$k])) ? trim($_POST[$k]) : '';
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}
function oneline($v) { return preg_replace('/[\r\n\t]+/', ' ', $v); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: /', true, 303); exit; }

$form = field('form', 20) === 'playground' ? 'playground' : 'proposal';
$anchor = $form === 'playground' ? 'pg-book' : 'call';

// Bots: verborgen veld ingevuld of binnen 3 seconden verstuurd -> doen alsof het gelukt is, niets mailen.
$t = (int) field('t', 20);
$age = microtime(true) * 1000 - $t;
if (field('website') !== '' || ($t > 0 && $age >= 0 && $age < 3000)) done(true, $anchor);

$name  = oneline(field('name', 120));
$email = oneline(field('email', 160));
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) done(false, $anchor);

if ($form === 'proposal') {
    $kinds = ['Solo exhibition', 'Group show', 'Digital / crypto art', 'Workshop or talk', 'Event or launch'];
    $kind = field('kind', 60); if (!in_array($kind, $kinds, true)) $kind = 'Not specified';
    $msg = field('msg', 4000);
    $subject = "MINA Gallery - voorstel ($kind) - $name";
    $body = "Nieuw voorstel via minagallery.nl (open call)\n\n"
          . "Soort:   $kind\nNaam:    $name\nE-mail:  $email\n\n"
          . "Over het werk:\n" . ($msg ?: '-') . "\n";
} else {
    $ppls = ['2 – 6', '7 – 12', 'More (standing event)'];
    $ppl = field('ppl', 40); if (!in_array($ppl, $ppls, true)) $ppl = '-';
    $date = preg_match('/^\d{4}-\d{2}-\d{2}$/', field('date', 10)) ? field('date', 10) : '';
    $what = field('what', 3000);
    $subject = "MINA's Playground - aanvraag" . ($date ? " ($date)" : '') . " - $name";
    $body = "Nieuwe aanvraag MINA's Playground via minagallery.nl\n\n"
          . "Datum:   " . ($date ?: '-') . "\nPersonen: $ppl\nNaam:    $name\nE-mail:  $email\n\n"
          . "Wat:\n" . ($what ?: '-') . "\n\n"
          . "Let op: dit is een aanvraag, nog geen boeking. Bevestig of bied een alternatief aan.\n";
}
$body .= "\nBeantwoorden: klik op Antwoorden (gaat naar $email).\n";

$headers = "From: MINA Gallery website <$FROM>\r\n"
         . "Reply-To: $email\r\n"
         . "MIME-Version: 1.0\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n"
         . "Content-Transfer-Encoding: 8bit";
$subj = function_exists('mb_encode_mimeheader') ? mb_encode_mimeheader($subject, 'UTF-8', 'B') : '=?UTF-8?B?' . base64_encode($subject) . '?=';
$ok = @mail($TO, $subj, $body, $headers, '-f' . $FROM);
if (!$ok) $ok = mail($TO, $subj, $body, $headers);
done((bool) $ok, $anchor);
