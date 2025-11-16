$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		var vw;

		// helper: fade audio element volume toward target over duration (ms)
		function fadeAudio(a, targetVolume, duration){
			if(!a) return;
			var start = typeof a.volume === 'number' ? a.volume : 1.0;
			var change = targetVolume - start;
			var steps = Math.max(1, Math.floor(duration / 50));
			var step = 0;
			var iv = setInterval(function(){
				step++;
				a.volume = Math.max(0, Math.min(1, start + change * (step / steps)));
				if(step >= steps) clearInterval(iv);
			}, 50);
			return iv;
		}

		// helper: create a soft-clipping waveshaper curve for subtle distortion
		// (retro/distortion helper removed — using simple gain only)
		$(window).resize(function(){
			 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			$('#b11').animate({top:240, left: vw-350},500);
			$('#b22').animate({top:240, left: vw-250},500);
			$('#b33').animate({top:240, left: vw-150},500);
			$('#b44').animate({top:240, left: vw-50},500);
			$('#b55').animate({top:240, left: vw+50},500);
			$('#b66').animate({top:240, left: vw+150},500);
			$('#b77').animate({top:240, left: vw+250},500);
		});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
		// baseline background music volume (raised per request)
		var baseMusicVolume = 0.70;
		try{ audio.volume = baseMusicVolume; }catch(e){}
		audio.play();

		// voice-over handling: duck music, boost and process voice via WebAudio
		var voice = $('.voice')[0];
		if(voice){
			try{
				setTimeout(function(){
					// duck music for clarity while voice plays (shallower duck so background is louder)
					fadeAudio(audio, 0.25, 250);

					// Web Audio setup for voice processing (retro effect + gain)
					var AudioCtx = window.AudioContext || window.webkitAudioContext;
					if(AudioCtx){
						if(!window._audioCtx) window._audioCtx = new AudioCtx();
						var ctx = window._audioCtx;
						// create processing chain only once
						if(!voice._webaudio){
							try{
								var src = ctx.createMediaElementSource(voice);

								// high-pass to remove low rumble
								var highpass = ctx.createBiquadFilter();
								highpass.type = 'highpass';
								highpass.frequency.value = 80;

								// presence boost (peaking EQ around 3kHz)
								var presence = ctx.createBiquadFilter();
								presence.type = 'peaking';
								presence.frequency.value = 3000;
								presence.Q.value = 1.0;
								presence.gain.value = 4.0; // moderate presence boost

								// compressor to control peaks and improve clarity
								var compressor = ctx.createDynamicsCompressor();
								compressor.threshold.value = -24;
								compressor.knee.value = 20;
								compressor.ratio.value = 6;
								compressor.attack.value = 0.003;
								compressor.release.value = 0.25;

								var voiceGain = ctx.createGain();
								voiceGain.gain.value = 4.0; // amplify voice (increased)

								// connect chain: src -> highpass -> presence -> compressor -> voiceGain -> destination
								src.connect(highpass);
								highpass.connect(presence);
								presence.connect(compressor);
								compressor.connect(voiceGain);
								voiceGain.connect(ctx.destination);

								voice._webaudio = { src: src, gain: voiceGain, nodes: { highpass: highpass, presence: presence, compressor: compressor } };
							}catch(e){
								console.warn('WebAudio chain creation failed:', e);
							}
						} else {
							// make sure gain is high enough
							try{ voice._webaudio.gain.gain.value = 4.0; }catch(e){}
						}
					} else {
						// fallback: increase element volume
						try{ voice.volume = 1.0; }catch(e){}
					}

					// play voice
					try{
						voice.play();
					}catch(e){ console.warn('voice.play failed:', e); }

					// when voice ends, restore music volume
					voice.addEventListener('ended', function(){
						fadeAudio(audio, baseMusicVolume, 800);
						if(voice._webaudio && voice._webaudio.gain) try{ voice._webaudio.gain.gain.value = 1.0; }catch(e){}
					}, {once:true});
				}, 350);
			}catch(e){
				console.warn('Voice-over scheduling failed:', e);
			}
		}

		$('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b3').addClass('balloons-rotate-behaviour-two');
		// $('#b4').addClass('balloons-rotate-behaviour-one');
		// $('#b5').addClass('balloons-rotate-behaviour-one');
		// $('#b6').addClass('balloons-rotate-behaviour-two');
		// $('#b7').addClass('balloons-rotate-behaviour-one');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
		 vw = $(window).width()/2;

		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')
		$('#b11').animate({top:240, left: vw-350},500);
		$('#b22').animate({top:240, left: vw-250},500);
		$('#b33').animate({top:240, left: vw-150},500);
		$('#b44').animate({top:240, left: vw-50},500);
		$('#b55').animate({top:240, left: vw+50},500);
		$('#b66').animate({top:240, left: vw+150},500);
		$('#b77').animate({top:240, left: vw+250},500);
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var i;

		// robust message loop over paragraphs in the .message block
		function msgLoop(i) {
			var $ps = $('.message .col-md-12 p');
			var total = $ps.length;
			if(total === 0) return;
			if(i < 0) i = 0;

			function delaysFor(index){
				var outDelay = 800, inDelay = 1000;
				if(index >= total - 2){
					// extend the last two paragraphs
					outDelay = 2000; inDelay = 4000;
				}
				return {out: outDelay, in: inDelay};
			}

			var d = delaysFor(i);
			$ps.eq(i).fadeOut('slow').delay(d.out).promise().done(function(){
				var next = i+1;
				if(next < total){
					var dn = delaysFor(next);
					$ps.eq(next).fadeIn('slow').delay(dn.in);
					msgLoop(next);
				} else {
					// end reached — fade last and show cake
					$ps.eq(total - 1).fadeOut('slow').promise().done(function(){
						$('.cake').fadeIn('fast');
					});
				}
			});
		}

		msgLoop(0);
		
	});
});




//alert('hello');